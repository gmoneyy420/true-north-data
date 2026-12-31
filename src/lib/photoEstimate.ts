// Client-side job photo analysis for the Estimate Calculator.
// Runs entirely in the browser with HTML5 Canvas: no uploads leave the device and no paid APIs are used.

export type PhotoView = "aerial" | "front" | "side" | "gutter" | "damage";
export type ReferenceScale = "door" | "story" | "garage";
export type DamageSeverity = "none" | "minor" | "moderate" | "severe";
export type StoriesId = "1" | "2" | "3";
export type PitchId = "low" | "standard" | "steep";

export const PHOTO_VIEWS: Record<PhotoView, { label: string; hint: string }> = {
  aerial: { label: "Roof Aerial", hint: "Drone or overhead view of the whole roof" },
  front: { label: "Front Elevation", hint: "Straight-on photo of the front of the home" },
  side: { label: "Side Elevation", hint: "Photo of one side wall and roof edge" },
  gutter: { label: "Gutter & Fascia", hint: "Eave line, gutters, fascia, and soffit" },
  damage: { label: "Storm Damage Close-up", hint: "Close-up of hail, wind, or worn areas" },
};

// Real-world height (ft) of the chosen reference object, and the share of the frame height it typically fills.
export const REFERENCE_SCALES: Record<ReferenceScale, { label: string; feet: number; frameShare: number }> = {
  door: { label: 'Standard 36" entry door (80" tall)', feet: 6.67, frameShare: 0.34 },
  story: { label: "8 ft story height", feet: 8, frameShare: 0.36 },
  garage: { label: "20 ft wide garage door", feet: 20, frameShare: 0.62 },
};

export const DAMAGE_LEVELS: Record<DamageSeverity, { label: string; wasteAdd: number }> = {
  none: { label: "None / Normal wear", wasteAdd: 0 },
  minor: { label: "Minor (few missing or bruised shingles)", wasteAdd: 2 },
  moderate: { label: "Moderate (scattered hail or wind damage)", wasteAdd: 4 },
  severe: { label: "Severe (widespread damage, full replacement)", wasteAdd: 6 },
};

export const PITCH_RISE: Record<PitchId, number> = { low: 4, standard: 6, steep: 9 };

export type ImageFeatures = {
  width: number;
  height: number;
  aspect: number;
  skyShare: number;
  vegetationShare: number;
  structureShare: number;
  structureWidthShare: number;
  structureHeightShare: number;
  edgeDensity: number;
  roofEdgeDensity: number;
  brightness: number;
  textureVariance: number;
  damageIndex: number;
};

export type PhotoEstimate = {
  features: ImageFeatures;
  view: PhotoView;
  footprintSqFt: number;
  roofSqFt: number;
  wallSqFt: number;
  sceneWidthFt: number;
  sceneHeightFt: number;
  confidence: "High" | "Medium" | "Low";
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not read this image."));
    image.src = src;
  });
}

export function extractFeatures(image: HTMLImageElement): ImageFeatures {
  const maxSide = 240;
  const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
  const width = Math.max(8, Math.round(image.naturalWidth * scale));
  const height = Math.max(8, Math.round(image.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Canvas is not available in this browser.");
  ctx.drawImage(image, 0, 0, width, height);
  const { data } = ctx.getImageData(0, 0, width, height);

  const lum = new Float32Array(width * height);
  const kind = new Uint8Array(width * height); // 0 structure, 1 sky, 2 vegetation
  let sky = 0;
  let vegetation = 0;
  let brightnessSum = 0;
  for (let i = 0; i < width * height; i += 1) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    lum[i] = l;
    brightnessSum += l;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const saturation = max === 0 ? 0 : (max - min) / max;
    // Blue sky, or near-white overcast sky. Light gray and beige walls/siding (l ~205-230) stay classified as structure.
    const isSky = (b > r + 18 && b >= g - 4 && l > 110) || (l > 236 && saturation < 0.08 && b >= r);
    const isVegetation = g > r + 12 && g > b + 12;
    if (isSky) {
      kind[i] = 1;
      sky += 1;
    } else if (isVegetation) {
      kind[i] = 2;
      vegetation += 1;
    }
  }

  // Sobel edge magnitude.
  const edges = new Uint8Array(width * height);
  let edgeCount = 0;
  let roofEdges = 0;
  let roofPixels = 0;
  let varianceSum = 0;
  let varianceCount = 0;
  let anomaly = 0;
  for (let y = 1; y < height - 1; y += 1) {
    for (let x = 1; x < width - 1; x += 1) {
      const i = y * width + x;
      const gx =
        -lum[i - width - 1] + lum[i - width + 1] - 2 * lum[i - 1] + 2 * lum[i + 1] - lum[i + width - 1] + lum[i + width + 1];
      const gy =
        -lum[i - width - 1] - 2 * lum[i - width] - lum[i - width + 1] + lum[i + width - 1] + 2 * lum[i + width] + lum[i + width + 1];
      const magnitude = Math.hypot(gx, gy);
      if (magnitude > 90) {
        edges[i] = 1;
        edgeCount += 1;
      }
      if (kind[i] === 0) {
        roofPixels += 1;
        if (magnitude > 90) roofEdges += 1;
        // Local contrast: damaged shingles and exposed underlayment raise small-scale texture.
        const local = Math.abs(lum[i] - lum[i - 1]) + Math.abs(lum[i] - lum[i + 1]) + Math.abs(lum[i] - lum[i - width]) + Math.abs(lum[i] - lum[i + width]);
        varianceSum += local;
        varianceCount += 1;
        if (local > 70) anomaly += 1;
      }
    }
  }

  // Structure bounding extent: columns/rows where structure pixels make up a meaningful share.
  let minCol = width;
  let maxCol = -1;
  for (let x = 0; x < width; x += 1) {
    let count = 0;
    for (let y = 0; y < height; y += 1) if (kind[y * width + x] === 0) count += 1;
    if (count / height > 0.18) {
      minCol = Math.min(minCol, x);
      maxCol = Math.max(maxCol, x);
    }
  }
  let minRow = height;
  let maxRow = -1;
  for (let y = 0; y < height; y += 1) {
    let count = 0;
    for (let x = 0; x < width; x += 1) if (kind[y * width + x] === 0) count += 1;
    if (count / width > 0.18) {
      minRow = Math.min(minRow, y);
      maxRow = Math.max(maxRow, y);
    }
  }
  const structureWidthShare = maxCol >= minCol ? (maxCol - minCol + 1) / width : 0.6;
  const structureHeightShare = maxRow >= minRow ? (maxRow - minRow + 1) / height : 0.6;
  const total = width * height;
  const textureVariance = varianceCount ? varianceSum / varianceCount : 0;
  const anomalyShare = roofPixels ? anomaly / roofPixels : 0;

  return {
    width: image.naturalWidth,
    height: image.naturalHeight,
    aspect: image.naturalWidth / Math.max(1, image.naturalHeight),
    skyShare: sky / total,
    vegetationShare: vegetation / total,
    structureShare: 1 - (sky + vegetation) / total,
    structureWidthShare,
    structureHeightShare,
    edgeDensity: edgeCount / Math.max(1, (width - 2) * (height - 2)),
    roofEdgeDensity: roofPixels ? roofEdges / roofPixels : 0,
    brightness: brightnessSum / total,
    textureVariance,
    damageIndex: clamp(anomalyShare * 2.2 + textureVariance / 160, 0, 1),
  };
}

export function estimateFromPhoto(
  features: ImageFeatures,
  view: PhotoView,
  reference: ReferenceScale,
  stories: StoriesId,
  pitch: PitchId,
): PhotoEstimate {
  const ref = REFERENCE_SCALES[reference];
  const aspect = features.aspect;
  const pitchFactor = Math.sqrt(1 + (PITCH_RISE[pitch] / 12) ** 2);
  const storyCount = stories === "3" ? 3 : Number(stories);
  const widthShare = clamp(features.structureWidthShare, 0.12, 1);
  const heightShare = clamp(features.structureHeightShare, 0.1, 1);
  // Reference calibration multiplier: larger reference objects imply the photo was framed wider.
  const refMultiplier = reference === "door" ? 1 : reference === "story" ? 1.12 : 1.3;

  let footprint = 0;
  let wall = 0;
  let frameWidthFt = 0;
  let confidence: PhotoEstimate["confidence"] = "Medium";

  if (view === "front" || view === "side" || view === "gutter") {
    // Elevation: the detected structure height corresponds to the walls plus the visible roof.
    const structureHeightFt = storyCount * 9 + (view === "gutter" ? 3 : 6 + PITCH_RISE[pitch] * 0.35);
    const feetPerFrameHeight = structureHeightFt / heightShare;
    const structureWidthFt = feetPerFrameHeight * aspect * widthShare * refMultiplier;
    frameWidthFt = feetPerFrameHeight * aspect;
    if (view === "front") {
      footprint = structureWidthFt * structureWidthFt * 0.68;
      wall = structureWidthFt * storyCount * 9 * 0.86;
      confidence = "Medium";
    } else if (view === "side") {
      footprint = structureWidthFt * structureWidthFt * 1.35;
      wall = structureWidthFt * storyCount * 9 * 0.9;
      confidence = "Medium";
    } else {
      footprint = structureWidthFt * structureWidthFt * 0.62;
      wall = structureWidthFt * storyCount * 9 * 0.86;
      confidence = "Low";
    }
  } else if (view === "aerial") {
    // Overhead: scale from a typical drone frame, adjusted by the reference calibration.
    frameWidthFt = (ref.feet / ref.frameShare) * aspect * 2.6 * refMultiplier;
    const frameHeightFt = frameWidthFt / aspect;
    const structureWidthFt = frameWidthFt * widthShare;
    const structureDepthFt = frameHeightFt * heightShare;
    footprint = structureWidthFt * structureDepthFt * 0.95;
    wall = 2 * (structureWidthFt + structureDepthFt) * storyCount * 9 * 0.86;
    confidence = "High";
  } else {
    // Close-up: only a patch is visible, so scale from typical home size by stories.
    const typical = storyCount === 1 ? 1500 : storyCount === 2 ? 2300 : 3000;
    footprint = typical * (0.85 + 0.3 * clamp(features.structureShare, 0, 1)) * refMultiplier;
    wall = typical * 0.9;
    frameWidthFt = 18 * refMultiplier;
    confidence = "Low";
  }

  footprint = clamp(footprint, 400, 12000);
  const roofSqFt = footprint * pitchFactor * 1.06;
  return {
    features,
    view,
    footprintSqFt: Math.round(footprint),
    roofSqFt: Math.round(roofSqFt),
    wallSqFt: Math.round(clamp(wall, 300, 16000)),
    sceneWidthFt: Math.round(frameWidthFt),
    sceneHeightFt: Math.round(frameWidthFt / aspect),
    confidence,
  };
}

export function wasteFactor(pitch: PitchId, damage: DamageSeverity, complexity: number): number {
  const base = pitch === "low" ? 8 : pitch === "standard" ? 10 : 15;
  const complexityAdd = complexity > 0.16 ? 3 : complexity > 0.09 ? 1 : 0;
  return clamp(base + complexityAdd + DAMAGE_LEVELS[damage].wasteAdd, 5, 25);
}

export function suggestedDamage(features: ImageFeatures[]): DamageSeverity {
  if (!features.length) return "none";
  const avg = features.reduce((sum, f) => sum + f.damageIndex, 0) / features.length;
  if (avg > 0.62) return "severe";
  if (avg > 0.42) return "moderate";
  if (avg > 0.24) return "minor";
  return "none";
}

// Draws a demo jobsite photo (front elevation of a two-story home) so visitors can try the photo estimator.
export function makeDemoPhoto(): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 800;
  const ctx = canvas.getContext("2d");
  if (!ctx) return Promise.reject(new Error("Canvas unavailable"));
  const sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, "#5aa9e6");
  sky.addColorStop(1, "#cfe8f7");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1200, 800);
  ctx.fillStyle = "#5f8f3e";
  ctx.fillRect(0, 560, 1200, 240);
  // Roof
  ctx.fillStyle = "#4b4f55";
  ctx.beginPath();
  ctx.moveTo(170, 330);
  ctx.lineTo(600, 110);
  ctx.lineTo(1030, 330);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(20,22,26,0.55)";
  ctx.lineWidth = 2;
  for (let y = 140; y < 330; y += 16) {
    const half = ((y - 110) / 220) * 430;
    ctx.beginPath();
    ctx.moveTo(600 - half, y);
    ctx.lineTo(600 + half, y);
    ctx.stroke();
  }
  // Hail bruises
  ctx.fillStyle = "rgba(25,25,28,0.55)";
  for (const [x, y] of [[520, 230], [640, 250], [700, 200], [470, 290], [760, 290], [590, 180], [660, 310]]) {
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // Walls
  ctx.fillStyle = "#d9d2c3";
  ctx.fillRect(220, 330, 760, 250);
  ctx.fillStyle = "#b8ad98";
  for (let y = 342; y < 580; y += 18) ctx.fillRect(220, y, 760, 2);
  // Door (reference ~80in tall)
  ctx.fillStyle = "#6b3f24";
  ctx.fillRect(560, 440, 80, 140);
  ctx.fillStyle = "#e8c15a";
  ctx.beginPath();
  ctx.arc(628, 512, 4, 0, Math.PI * 2);
  ctx.fill();
  // Windows
  ctx.fillStyle = "#9cc7e6";
  for (const [x, y] of [[280, 370], [420, 370], [700, 370], [850, 370], [290, 470], [830, 470]]) {
    ctx.fillRect(x, y, 80, 70);
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 5;
    ctx.strokeRect(x, y, 80, 70);
  }
  // Garage
  ctx.fillStyle = "#c9c1b1";
  ctx.fillRect(980, 420, 0, 0);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not create demo photo"))), "image/jpeg", 0.9),
  );
}
