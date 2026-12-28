"use client";

import { useEffect, useRef } from "react";
import landDelta from "@/data/landDotsDelta.json";

type Vec3 = [number, number, number];

type City = {
  name: string;
  lat: number;
  lon: number;
  core: boolean;
  dx: number;
  dy: number;
  align: CanvasTextAlign;
};

// Upper Midwest coverage nodes plus major US metros the trails reach.
const CITIES: City[] = [
  { name: "EAU CLAIRE", lat: 44.8113, lon: -91.4985, core: true, dx: -10, dy: -8, align: "right" },
  { name: "MILWAUKEE", lat: 43.0389, lon: -87.9065, core: true, dx: 10, dy: 4, align: "left" },
  { name: "MADISON", lat: 43.0731, lon: -89.4012, core: true, dx: -9, dy: 14, align: "right" },
  { name: "GREEN BAY", lat: 44.5133, lon: -88.0133, core: true, dx: 10, dy: -8, align: "left" },
  { name: "MINNEAPOLIS", lat: 44.9778, lon: -93.265, core: true, dx: -10, dy: -6, align: "right" },
  { name: "ST. PAUL", lat: 44.9537, lon: -93.09, core: true, dx: 9, dy: 12, align: "left" },
  { name: "DES MOINES", lat: 41.5868, lon: -93.625, core: true, dx: -10, dy: 6, align: "right" },
  { name: "CEDAR RAPIDS", lat: 41.9779, lon: -91.6656, core: true, dx: 8, dy: 14, align: "left" },
  { name: "CHICAGO", lat: 41.8781, lon: -87.6298, core: false, dx: 10, dy: 10, align: "left" },
  { name: "DULUTH", lat: 46.7867, lon: -92.1005, core: true, dx: 9, dy: -8, align: "left" },
  { name: "LA CROSSE", lat: 43.8014, lon: -91.2396, core: true, dx: -9, dy: 4, align: "right" },
  { name: "SIOUX FALLS", lat: 43.546, lon: -96.7313, core: false, dx: -9, dy: 4, align: "right" },
  { name: "KANSAS CITY", lat: 39.0997, lon: -94.5786, core: false, dx: -9, dy: 10, align: "right" },
  { name: "ST. LOUIS", lat: 38.627, lon: -90.1994, core: false, dx: 9, dy: 10, align: "left" },
  { name: "DETROIT", lat: 42.3314, lon: -83.0458, core: false, dx: 9, dy: -4, align: "left" },
  { name: "DENVER", lat: 39.7392, lon: -104.9903, core: false, dx: -9, dy: 4, align: "right" },
  { name: "DALLAS", lat: 32.7767, lon: -96.797, core: false, dx: -9, dy: 8, align: "right" },
  { name: "ATLANTA", lat: 33.749, lon: -84.388, core: false, dx: 9, dy: 8, align: "left" },
  { name: "NEW YORK", lat: 40.7128, lon: -74.006, core: false, dx: 9, dy: 4, align: "left" },
  { name: "SEATTLE", lat: 47.6062, lon: -122.3321, core: false, dx: -9, dy: -6, align: "right" },
  { name: "LOS ANGELES", lat: 34.0522, lon: -118.2437, core: false, dx: -9, dy: 8, align: "right" },
  { name: "TORONTO", lat: 43.6532, lon: -79.3832, core: false, dx: 9, dy: -6, align: "left" },
];

const ARCS: [number, number, number][] = [
  // [from, to, period seconds]
  [0, 4, 5.2],
  [0, 1, 6.1],
  [0, 2, 4.4],
  [0, 3, 5.6],
  [4, 6, 5.0],
  [6, 7, 3.8],
  [7, 1, 4.6],
  [1, 8, 4.2],
  [2, 8, 4.8],
  [4, 9, 4.0],
  [0, 10, 3.6],
  [4, 11, 4.4],
  [6, 12, 4.6],
  [8, 13, 5.0],
  [3, 14, 5.4],
  [8, 18, 7.5],
  [6, 16, 6.4],
  [13, 17, 6.2],
  [11, 15, 6.0],
  [15, 20, 5.8],
  [15, 19, 6.6],
  [14, 21, 5.2],
  [0, 8, 5.8],
];

const D2R = Math.PI / 180;

function toVec(lat: number, lon: number): Vec3 {
  const la = lat * D2R;
  const lo = lon * D2R;
  return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
}

function decodeLand(): Float32Array {
  const d = landDelta as number[];
  const out = new Float32Array((d.length / 2) * 3);
  let lat = 0;
  let lon = 0;
  for (let i = 0, j = 0; i < d.length; i += 2, j += 3) {
    lat += d[i];
    lon += d[i + 1];
    const v = toVec(lat / 10, lon / 10);
    out[j] = v[0];
    out[j + 1] = v[1];
    out[j + 2] = v[2];
  }
  return out;
}

function slerp(a: Vec3, b: Vec3, t: number): Vec3 {
  let dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  dot = Math.max(-1, Math.min(1, dot));
  const omega = Math.acos(dot);
  if (omega < 1e-6) return a;
  const s = Math.sin(omega);
  const k1 = Math.sin((1 - t) * omega) / s;
  const k2 = Math.sin(t * omega) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

export function OrbitalGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const land = decodeLand();
    const cityVecs = CITIES.map((c) => toVec(c.lat, c.lon));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;
    let visible = true;

    // View orientation: centered on the Upper Midwest.
    const baseLat = 40;
    const baseLon = -93;
    let dragLon = 0;
    let dragLat = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let pointerInside = false;
    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    const stars: { x: number; y: number; r: number; a: number; p: number }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      stars.length = 0;
      const count = Math.round((width * height) / 5200);
      let seed = 1337;
      const rnd = () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      };
      for (let i = 0; i < count; i++) {
        stars.push({ x: rnd() * width, y: rnd() * height, r: 0.3 + rnd() * 0.9, a: 0.15 + rnd() * 0.55, p: rnd() * Math.PI * 2 });
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);
    resize();

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerInside = true;
      targetTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      targetTiltY = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      if (!dragging) return;
      dragLon -= (e.clientX - lastX) * 0.35;
      dragLat += (e.clientY - lastY) * 0.25;
      dragLat = Math.max(-35, Math.min(35, dragLat));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };
    const onLeave = () => {
      pointerInside = false;
      targetTiltX = 0;
      targetTiltY = 0;
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(canvas);

    const start = performance.now();

    function draw(now: number) {
      if (!ctx) return;
      const t = (now - start) / 1000;
      const mobile = width < 520;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Starfield
      for (const s of stars) {
        const tw = reduceMotion ? 1 : 0.75 + 0.25 * Math.sin(t * 0.8 + s.p);
        ctx.fillStyle = `rgba(210, 222, 240, ${(s.a * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const cx = width / 2;
      const cy = height / 2 + (mobile ? 0 : 4);
      const R = Math.min(width, height) * (mobile ? 0.4 : 0.41);

      if (!reduceMotion) {
        tiltX += (targetTiltX - tiltX) * 0.05;
        tiltY += (targetTiltY - tiltY) * 0.05;
      }
      const sway = reduceMotion ? 0 : Math.sin(t * 0.12) * 9;
      const lon0 = (baseLon + sway + dragLon + tiltX) * D2R;
      const lat0 = Math.max(-80, Math.min(80, baseLat + dragLat - tiltY)) * D2R;
      const sinLat0 = Math.sin(lat0);
      const cosLat0 = Math.cos(lat0);
      const sinLon0 = Math.sin(lon0);
      const cosLon0 = Math.cos(lon0);

      // Rotate a unit vector into view space: returns [screenX, screenY, depth]
      const project = (v: Vec3): Vec3 => {
        const x1 = v[0] * cosLon0 + v[1] * sinLon0;
        const y1 = -v[0] * sinLon0 + v[1] * cosLon0;
        const z1 = v[2];
        const depth = cosLat0 * x1 + sinLat0 * z1;
        const sy = cosLat0 * z1 - sinLat0 * x1;
        return [y1, sy, depth];
      };

      // Outer atmosphere glow
      const halo = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.28);
      halo.addColorStop(0, "rgba(190, 215, 255, 0.16)");
      halo.addColorStop(0.35, "rgba(160, 190, 235, 0.06)");
      halo.addColorStop(1, "rgba(120, 150, 200, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // Orbit rings (behind)
      const drawOrbit = (rx: number, ry: number, rot: number, phase: number, front: boolean) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.beginPath();
        if (front) ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI);
        else ctx.ellipse(0, 0, rx, ry, 0, Math.PI, Math.PI * 2);
        ctx.strokeStyle = front ? "rgba(200, 214, 235, 0.28)" : "rgba(200, 214, 235, 0.12)";
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
        // satellite
        const ang = phase + (front ? 0 : 0);
        const sx = Math.cos(ang) * rx;
        const sy = Math.sin(ang) * ry;
        const isFront = Math.sin(ang) >= 0;
        if (isFront === front) {
          ctx.fillStyle = "rgba(255,255,255,0.95)";
          ctx.shadowColor = "rgba(200,225,255,0.9)";
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
        ctx.restore();
      };
      const orbitPhase = reduceMotion ? 0.8 : t * 0.25;
      drawOrbit(R * 1.22, R * 0.36, -0.42, orbitPhase, false);
      drawOrbit(R * 1.12, R * 0.3, 0.55, -orbitPhase * 0.7 + 2, false);

      // Globe body
      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.05, cx, cy, R);
      body.addColorStop(0, "#0d1118");
      body.addColorStop(0.55, "#06080c");
      body.addColorStop(1, "#020305");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      // Graticule
      ctx.lineWidth = 0.6;
      const grat = (pts: Vec3[]) => {
        ctx!.beginPath();
        let pen = false;
        for (const p of pts) {
          const q = project(p);
          if (q[2] <= 0.0) {
            pen = false;
            continue;
          }
          const sx = cx + q[0] * R;
          const sy = cy - q[1] * R;
          if (!pen) {
            ctx!.moveTo(sx, sy);
            pen = true;
          } else ctx!.lineTo(sx, sy);
        }
        ctx!.stroke();
      };
      ctx.strokeStyle = "rgba(170, 190, 220, 0.11)";
      for (let lon = -180; lon < 180; lon += 15) {
        const pts: Vec3[] = [];
        for (let lat = -90; lat <= 90; lat += 3) pts.push(toVec(lat, lon));
        grat(pts);
      }
      for (let lat = -75; lat <= 75; lat += 15) {
        const pts: Vec3[] = [];
        for (let lon = -180; lon <= 180; lon += 3) pts.push(toVec(lat, lon));
        grat(pts);
      }

      // Land dots
      const dotR = mobile ? 0.75 : 0.95;
      for (let i = 0; i < land.length; i += 3) {
        const q = project([land[i], land[i + 1], land[i + 2]]);
        if (q[2] <= 0.02) continue;
        const sx = cx + q[0] * R;
        const sy = cy - q[1] * R;
        const a = 0.22 + 0.5 * q[2];
        ctx.fillStyle = `rgba(196, 210, 232, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, dotR * (0.7 + 0.3 * q[2]), 0, Math.PI * 2);
        ctx.fill();
      }

      // Limb shading
      const limb = ctx.createRadialGradient(cx, cy, R * 0.7, cx, cy, R);
      limb.addColorStop(0, "rgba(0,0,0,0)");
      limb.addColorStop(1, "rgba(0,0,0,0.55)");
      ctx.fillStyle = limb;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      ctx.restore();

      // Rim light
      ctx.strokeStyle = "rgba(215, 228, 248, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(170, 200, 240, 0.12)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, R + 2.5, 0, Math.PI * 2);
      ctx.stroke();

      // Arcs / trails
      ARCS.forEach(([ai, bi, period], idx) => {
        const a = cityVecs[ai];
        const b = cityVecs[bi];
        const N = 64;
        const pts: (Vec3 | null)[] = [];
        let ang = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
        const lift = 0.08 + ang * 0.34;
        for (let k = 0; k <= N; k++) {
          const u = k / N;
          const v = slerp(a, b, u);
          const h = 1 + lift * Math.sin(Math.PI * u);
          const q = project([v[0] * h, v[1] * h, v[2] * h]);
          // hide arc segments behind the globe
          const rr = Math.hypot(q[0], q[1]);
          if (q[2] < 0 && rr < 1) pts.push(null);
          else pts.push(q);
        }
        // faint full path
        ctx.beginPath();
        let pen = false;
        for (const q of pts) {
          if (!q) {
            pen = false;
            continue;
          }
          const sx = cx + q[0] * R;
          const sy = cy - q[1] * R;
          if (!pen) {
            ctx.moveTo(sx, sy);
            pen = true;
          } else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = "rgba(205, 222, 248, 0.55)";
        ctx.lineWidth = mobile ? 1 : 1.2;
        ctx.stroke();

        // moving trail head
        const offset = (idx * 0.37) % 1;
        const prog = reduceMotion ? 0.5 + ((idx * 0.13) % 0.45) : ((t / period + offset) % 1);
        const tail = 0.42;
        const head = prog * (1 + tail);
        ctx.lineWidth = mobile ? 2 : 2.6;
        ctx.lineCap = "round";
        for (let k = 1; k <= N; k++) {
          const u0 = (k - 1) / N;
          const u1 = k / N;
          if (u1 > head || u0 < head - tail) continue;
          const p0 = pts[k - 1];
          const p1 = pts[k];
          if (!p0 || !p1) continue;
          const fade = 1 - (head - u1) / tail;
          ctx.strokeStyle = `rgba(255, 255, 255, ${(0.45 + 0.55 * fade).toFixed(3)})`;
          ctx.shadowColor = "rgba(200, 225, 255, 1)";
          ctx.shadowBlur = mobile ? 10 : 14;
          ctx.beginPath();
          ctx.moveTo(cx + p0[0] * R, cy - p0[1] * R);
          ctx.lineTo(cx + p1[0] * R, cy - p1[1] * R);
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
      });

      // Front orbit halves
      drawOrbit(R * 1.22, R * 0.36, -0.42, orbitPhase, true);
      drawOrbit(R * 1.12, R * 0.3, 0.55, -orbitPhase * 0.7 + 2, true);

      // City nodes
      ctx.font = (mobile ? "8.5" : "10") + 'px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = "middle";
      type LabelItem = { name: string; core: boolean; sx: number; sy: number; side: -1 | 1 };
      const labelItems: LabelItem[] = [];
      CITIES.forEach((c, i) => {
        const q = project(cityVecs[i]);
        if (q[2] <= 0.05) return;
        const sx = cx + q[0] * R;
        const sy = cy - q[1] * R;
        const pulse = reduceMotion ? 0.5 : (Math.sin(t * 2.2 + i * 0.9) + 1) / 2;
        const base = c.core ? 2.6 : 1.8;
        ctx.strokeStyle = "rgba(220, 235, 255, " + (0.55 * (1 - pulse) * q[2]).toFixed(3) + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(sx, sy, base + 2 + pulse * (c.core ? 9 : 5), 0, Math.PI * 2);
        ctx.stroke();
        const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, base * 5);
        g.addColorStop(0, c.core ? "rgba(235, 245, 255, 0.75)" : "rgba(210, 225, 245, 0.45)");
        g.addColorStop(1, "rgba(200, 220, 255, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sx, sy, base * 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "rgba(210, 230, 255, 1)";
        ctx.shadowBlur = c.core ? 12 : 6;
        ctx.beginPath();
        ctx.arc(sx, sy, base, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        const mobileSkip = ["ST. PAUL", "LA CROSSE", "DULUTH", "MADISON", "GREEN BAY"];
        const showLabel = c.core ? !(mobile && mobileSkip.includes(c.name)) : !mobile && c.name === "CHICAGO" && q[2] > 0.3;
        if (!showLabel) return;
        labelItems.push({ name: c.name, core: c.core, sx, sy, side: sx < cx ? -1 : 1 });
      });

      // Telemetry callouts: stack labels in columns near the left and right edges.
      const gap = mobile ? 13 : 17;
      const topLimit = mobile ? 30 : 40;
      const bottomLimit = height - (mobile ? 30 : 40);
      ([-1, 1] as const).forEach((side) => {
        const items = labelItems.filter((l) => l.side === side).sort((a, b) => a.sy - b.sy);
        if (!items.length) return;
        const ys = items.map((l) => l.sy);
        for (let k = 1; k < ys.length; k++) if (ys[k] < ys[k - 1] + gap) ys[k] = ys[k - 1] + gap;
        if (ys[ys.length - 1] > bottomLimit) {
          ys[ys.length - 1] = bottomLimit;
          for (let k = ys.length - 2; k >= 0; k--) if (ys[k] > ys[k + 1] - gap) ys[k] = ys[k + 1] - gap;
        }
        if (ys[0] < topLimit) {
          ys[0] = topLimit;
          for (let k = 1; k < ys.length; k++) if (ys[k] < ys[k - 1] + gap) ys[k] = ys[k - 1] + gap;
        }
        items.forEach((l, k) => {
          const ly = ys[k];
          const w = ctx!.measureText(l.name).width;
          const edge = side === -1 ? (mobile ? 8 : 16) : width - (mobile ? 8 : 16);
          const inner = side === -1 ? edge + w : edge - w;
          const elbow = side === -1 ? inner + (mobile ? 6 : 14) : inner - (mobile ? 6 : 14);
          ctx!.strokeStyle = l.core ? "rgba(210, 224, 244, 0.55)" : "rgba(170, 186, 210, 0.35)";
          ctx!.lineWidth = 0.7;
          ctx!.beginPath();
          ctx!.moveTo(l.sx + side * 5, l.sy);
          ctx!.lineTo(elbow, ly);
          ctx!.lineTo(side === -1 ? inner + 3 : inner - 3, ly);
          ctx!.stroke();
          ctx!.fillStyle = l.core ? "rgba(255,255,255,0.94)" : "rgba(186, 196, 210, 0.82)";
          ctx!.textAlign = side === -1 ? "left" : "right";
          ctx!.fillText(l.name, edge, ly);
        });
      });
    }

    const loop = (now: number) => {
      if (!running) return;
      if (visible && !document.hidden) draw(now);
      raf = requestAnimationFrame(loop);
    };
    draw(performance.now());
    if (!reduceMotion) raf = requestAnimationFrame(loop);
    // redraw once fonts are ready so labels use JetBrains Mono
    if (document.fonts?.ready) document.fonts.ready.then(() => draw(performance.now()));

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="globe-stage">
      <span className="globe-corner tl" aria-hidden="true" />
      <span className="globe-corner tr" aria-hidden="true" />
      <span className="globe-corner bl" aria-hidden="true" />
      <span className="globe-corner br" aria-hidden="true" />
      <div className="globe-hud globe-hud-top" aria-hidden="true">
        <span>ORBITAL COVERAGE // ALL 50 STATES + DC</span>
        <span className="globe-live"><i /> LIVE</span>
      </div>
      <canvas
        ref={canvasRef}
        className="globe-canvas"
        role="img"
        aria-label="Animated orbital globe with glowing geolocation points across Wisconsin, Minnesota, Iowa, and major US metros, connected by data trails"
      />
      <div className="globe-hud globe-hud-bottom" aria-hidden="true">
        <span>44.81° N · 91.50° W // EAU CLAIRE</span>
        <span>333,598 PARCELS</span>
      </div>
    </div>
  );
}
