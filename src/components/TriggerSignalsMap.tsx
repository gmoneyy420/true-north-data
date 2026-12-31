"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { STATE_COVERAGE, type LocalSignal, type StateCoverage } from "@/data/stateCoverage";
import cityCoverageData from "@/data/cityCoverage.json";
import { TRIGGER_PACKS } from "@/lib/consumerPacks";
import { US_STATE_PATHS } from "@/data/usStatePaths";

type SignalId = "all" | "storm" | "roof" | "permits" | "movers";

const SIGNALS: { id: SignalId; label: string }[] = [
  { id: "all", label: "All Signals" },
  { id: "storm", label: "Storm & Hail" },
  { id: "roof", label: "GPS Roof Imaging" },
  { id: "permits", label: "Residential Permits" },
  { id: "movers", label: "New Movers" },
];

// Selected map callouts get callout pills to the right of the Atlantic coast (their real paths stay clickable too).
const CALLOUTS: { code: string; x: number; y: number; tx: number; ty: number }[] = [
  { code: "CT", x: 885.9, y: 190.5, tx: 944, ty: 118 },
  { code: "RI", x: 904.7, y: 184.3, tx: 944, ty: 150 },
  { code: "NJ", x: 861.5, y: 230.2, tx: 944, ty: 182 },
  { code: "DE", x: 853.3, y: 260, tx: 944, ty: 214 },
  { code: "MD", x: 831.6, y: 263.5, tx: 944, ty: 246 },
  { code: "DC", x: 827.8, y: 267.3, tx: 944, ty: 278 },
];
const CALLOUT_CODES = new Set(CALLOUTS.map((c) => c.code));

// Label nudges (Albers USA units) for states whose centroid falls awkwardly.
const LABEL_NUDGE: Record<string, [number, number]> = {
  MI: [14, 22],
  FL: [16, 6],
  LA: [-8, 0],
  KY: [6, 2],
  WV: [-4, 4],
  ID: [0, 12],
  NY: [-6, 4],
  VA: [-8, 6],
  CA: [-6, 0],
  MA: [8, -6],
  HI: [0, 0],
};

// Verified Wisconsin regional aggregates (counts only, no names or street addresses), computed from
// /workspace/consumer-property-datasets and /workspace/true-north-data-site/src/data/wisconsin_commercial_summary_by_county.json.
const WI_REGIONS: {
  id: string;
  title: string;
  counties: string;
  cities: string[];
  stats: { label: string; value: number }[];
  note: string;
}[] = [
  {
    id: "eau-claire-chippewa-valley",
    title: "Eau Claire & Chippewa Valley",
    counties: "Eau Claire, Chippewa & Dunn Counties",
    cities: ["Eau Claire", "Altoona", "Chippewa Falls", "Menomonie"],
    stats: [
      { label: "Eau Claire County residential permits", value: 930 },
      { label: "Eau Claire & Chippewa residential homeowner records", value: 64197 },
      { label: "Eau Claire & Chippewa storm-hit homeowner records", value: 47044 },
      { label: "New movers, Oct-Nov 2026 (3 counties)", value: 548 },
      { label: "Foreclosure & estate transfer triggers (3 counties)", value: 71 },
      { label: "NOAA hail & wind events 2025-2026 (3 counties)", value: 33 },
      { label: "Housing units (Census, 25 ZIP codes)", value: 96118 },
      { label: "Commercial parcels (3 counties)", value: 7326 },
    ],
    note: "Every ZIP code in Eau Claire, Chippewa, and Dunn Counties recorded severe storm events in 2025-2026.",
  },
  {
    id: "wausau-central-wi",
    title: "Wausau & Central WI",
    counties: "Marathon, Portage & Wood Counties",
    cities: ["Wausau", "Weston", "Schofield", "Rothschild", "Stevens Point", "Marshfield"],
    stats: [
      { label: "New movers, Oct-Nov 2026 (3 counties)", value: 695 },
      { label: "Foreclosure & estate transfer triggers (3 counties)", value: 106 },
      { label: "NOAA hail & wind events 2025-2026 (3 counties)", value: 68 },
      { label: "Housing units (Census, 39 ZIP codes)", value: 123927 },
      { label: "Owner-occupied housing units (Census)", value: 83476 },
      { label: "Housing units built before 2000 (Census)", value: 97583 },
      { label: "Commercial parcels (3 counties)", value: 9057 },
    ],
    note: "Every ZIP code in Marathon, Portage, and Wood Counties recorded severe storm events in 2025-2026. Also covered by the statewide Wisconsin new-mover feed.",
  },
];

type CityCoverage = Pick<StateCoverage, "zips" | "housingUnits" | "ownerOccupiedUnits" | "stormZips" | "hailZips" | "winterZips" | "housingBuiltBefore2000"> & {
  counties: string[];
  zipCodes: string[];
};
const CITY_COVERAGE: Record<string, Record<string, CityCoverage>> = cityCoverageData;
const CITY_CHECKOUT = TRIGGER_PACKS.find((pack) => pack.id === "all-50-states-weekly")!.checkout;

const hasWord = (text: string, word: string) =>
  (" " + text.toLowerCase().replace(/[^a-z0-9]+/g, " ") + " ").includes(
    " " + word.toLowerCase().replace(/[^a-z0-9]+/g, " ") + " ",
  );

const VIEW_W = 975;
const VIEW_H = 610;

const fmt = (n: number) => n.toLocaleString("en-US");
const pct = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 100) : 0);
const sumLocal = (items: { count: number }[]) => items.reduce((total, item) => total + item.count, 0);

function intensity(state: StateCoverage, signal: SignalId): number {
  switch (signal) {
    case "storm":
      return state.stormZips / Math.max(1, state.zips);
    case "roof":
      return state.housingBuiltBefore2000 / Math.max(1, state.housingUnits);
    case "permits":
      return state.localPermits.length ? 1 : 0;
    case "movers":
      return state.localMovers.length ? 1 : 0;
    default:
      return 0.35 + 0.65 * (state.stormZips / Math.max(1, state.zips));
  }
}

function tint(state: StateCoverage, signal: SignalId): string {
  const level = intensity(state, signal);
  const amber = signal === "roof" || signal === "permits" || signal === "movers";
  const local = signal === "permits" || signal === "movers";
  if (local && level === 0) return "rgba(2, 6, 23, 0.42)";
  const alpha = local ? 0.36 : amber ? 0.05 + level * 0.3 : 0.02 + level * 0.24;
  return amber ? `rgba(245, 158, 11, ${alpha.toFixed(2)})` : `rgba(56, 189, 248, ${alpha.toFixed(2)})`;
}

export function TriggerSignalsMap() {
  const [signal, setSignal] = useState<SignalId>("all");
  const [selected, setSelected] = useState("WI");
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const cityCardRef = useRef<HTMLElement>(null);
  const byCode = useMemo(() => new Map(STATE_COVERAGE.map((s) => [s.code, s])), []);
  const state = byCode.get(selected) ?? STATE_COVERAGE[0];
  const cityData = selectedCity ? CITY_COVERAGE[state.code]?.[selectedCity] : undefined;
  const cityCounties = cityData?.counties ?? (state.code === "WI" && selectedCity === "Weston" ? ["Marathon County"] : []);
  const selectedRegion =
    selectedCity && state.code === "WI"
      ? WI_REGIONS.find((region) => region.cities.includes(selectedCity))
      : undefined;
  const visibleRegions = selectedCity ? WI_REGIONS.filter((region) => region.id === selectedRegion?.id) : WI_REGIONS;
  const viewStats = selectedCity ? cityData : state;

  const selectState = (code: string) => {
    if (code !== selected) {
      setSelected(code);
      setSelectedCity(null);
    }
  };

  const selectCity = (city: string, fromRegion = false) => {
    setSelectedCity(city);
    if (fromRegion) {
      requestAnimationFrame(() => {
        cityCardRef.current?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  };

  const localForCity = (items: LocalSignal[]) => {
    if (!selectedCity) return items;
    return items.filter((item) => {
      if (item.area.startsWith("Statewide")) return true;
      if (hasWord(item.area, selectedCity)) return true;
      return cityCounties.some((county) => {
        if (hasWord(item.area, county)) return true;
        const shortCounty = county.replace(/ County$/, "");
        return state.code === "WI" && item.area.includes("homeowner trigger datasets")
          ? hasWord(item.area, shortCounty)
          : false;
      });
    });
  };

  const cityButtons = (cities: string[], regional = false) => (
    <ul className={regional ? "tsm-cities tsm-wi-cities" : "tsm-cities"}>
      {cities.map((city) => (
        <li key={city}>
          <button
            type="button"
            className={selectedCity === city ? "tsm-city-button is-active" : "tsm-city-button"}
            aria-pressed={selectedCity === city}
            aria-controls={selectedCity ? "tsm-city-extraction" : undefined}
            onClick={() => selectCity(city, regional)}
          >
            {city}
          </button>
        </li>
      ))}
      {selectedCity && (
        <li>
          <button type="button" className="tsm-city-button tsm-city-reset" onClick={() => setSelectedCity(null)}>
            All cities
          </button>
        </li>
      )}
    </ul>
  );

  const totals = useMemo(
    () => ({
      zips: STATE_COVERAGE.reduce((t, s) => t + s.zips, 0),
      counties: STATE_COVERAGE.reduce((t, s) => t + s.counties, 0),
      stormZips: STATE_COVERAGE.reduce((t, s) => t + s.stormZips, 0),
    }),
    [],
  );

  const legend =
    signal === "storm"
      ? "Brighter cyan = larger share of the state's ZIP codes with NOAA severe storm events in 2025-2026."
      : signal === "roof"
        ? "Brighter amber = larger share of housing units built before 2000 (Census housing-age data used for aging-roof and GPS & aerial roof imaging targeting)."
        : signal === "permits"
          ? "Amber = states with a verified local residential permit extract built. Every state is covered by the nationwide ZIP trigger feed."
          : signal === "movers"
            ? "Amber = states with verified new-mover, recent homebuyer, or recent closing records built. Every state is covered by the nationwide ZIP trigger feed."
            : "Brighter cyan = larger share of the state's ZIP codes with NOAA severe storm events. Tap or click any state for its coverage breakdown.";

  const onKey = (code: string) => (event: KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelected(code);
    }
  };

  const ordered = [...US_STATE_PATHS].sort((a, b) => (a.code === selected ? 1 : 0) - (b.code === selected ? 1 : 0));

  return (
    <section className="tsm-section" id="trigger-map" aria-labelledby="tsm-title">
      <div className="tsm-bg" aria-hidden="true" />
      <div className="tsm-inner">
        <header className="tsm-heading">
          <p className="tsm-eyebrow">Trigger Data &amp; Homeowner Signals Map</p>
          <h2 id="tsm-title">Explore Trigger Coverage in All 50 States</h2>
          <p className="tsm-intro">
            Tap any state to see its active ZIP codes, counties, top covered cities, and trigger signals: NOAA storm
            &amp; hail events, winter weather, GPS &amp; aerial roof imaging for bad, damaged, worn, or aging roofs,
            residential permits, and new-mover homeowner signals. Aggregate coverage only, with no homeowner names or
            street addresses shown before checkout.
          </p>
          <p className="tsm-intro">
            Also included: Aerial Roof Imaging &amp; Satellite Roofline Measurement. In the 100% free Estimates tab, look up a property by address or GPS coordinates and trace its roof on the overhead satellite image. Roof geometry, square footage, and pitch help you prepare bids faster and contribute to the 0–100 opportunity score.
          </p>
        </header>

        <div className="tsm-filters" role="group" aria-label="Signal filters">
          {SIGNALS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`tsm-pill${signal === item.id ? " is-active" : ""}${item.id === "roof" || item.id === "permits" || item.id === "movers" ? " tsm-pill-amber" : ""}`}
              aria-pressed={signal === item.id}
              onClick={() => setSignal(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="tsm-layout">
          <div className="tsm-map-wrap">
            <div className="tsm-geo" role="group" aria-label="United States coverage map, All 50 States">
              <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="tsm-geo-svg" aria-label="Clickable map of the United States">
                <defs>
                  <pattern id="tsm-terrain" patternUnits="userSpaceOnUse" x="0" y="0" width={VIEW_W} height={VIEW_H}>
                    <image href="/images/night-terrain.jpg" x="0" y="0" width={VIEW_W} height={VIEW_H} preserveAspectRatio="xMidYMid slice" />
                  </pattern>
                  <linearGradient id="tsm-night" x1="0" y1="0" x2="0.3" y2="1">
                    <stop offset="0" stopColor="#020617" stopOpacity="0.12" />
                    <stop offset="0.55" stopColor="#031226" stopOpacity="0.06" />
                    <stop offset="1" stopColor="#000000" stopOpacity="0.22" />
                  </linearGradient>
                  <radialGradient id="tsm-sheen" cx="0.35" cy="0.2" r="0.8">
                    <stop offset="0" stopColor="#bae6fd" stopOpacity="0.16" />
                    <stop offset="0.6" stopColor="#38bdf8" stopOpacity="0.03" />
                    <stop offset="1" stopColor="#000000" stopOpacity="0.25" />
                  </radialGradient>
                  <filter id="tsm-relief" x="-4%" y="-4%" width="108%" height="108%">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="blur" />
                    <feSpecularLighting in="blur" surfaceScale="5" specularConstant="0.85" specularExponent="22" lightingColor="#d6f1ff" result="spec">
                      <feDistantLight azimuth="225" elevation="58" />
                    </feSpecularLighting>
                    <feComposite in="spec" in2="SourceAlpha" operator="in" result="specClip" />
                    <feComposite in="SourceGraphic" in2="specClip" operator="arithmetic" k1="0" k2="1" k3="0.55" k4="0" result="lit" />
                    <feDropShadow in="lit" dx="0" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.75" />
                  </filter>
                </defs>

                <g className="tsm-geo-states">
                  {ordered.map((shape) => {
                    const item = byCode.get(shape.code);
                    if (!item) return null;
                    const isSel = selected === shape.code;
                    return (
                      <g
                        key={shape.code}
                        className={`tsm-state${isSel ? " is-selected" : ""}`}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isSel}
                        aria-label={`${item.name}: ${fmt(item.zips)} ZIP codes, ${fmt(item.counties)} counties`}
                        data-state={shape.code}
                        onClick={() => selectState(shape.code)}
                        onKeyDown={onKey(shape.code)}
                      >
                        <title>{item.name}</title>
                        <path className="tsm-state-base" d={shape.d} fill="#02060d" />
                        <path className="tsm-state-terrain" d={shape.d} fill="url(#tsm-terrain)" />
                        <path className="tsm-state-night" d={shape.d} fill="url(#tsm-night)" />
                        <path className="tsm-state-sheen" d={shape.d} fill="url(#tsm-sheen)" />
                        <path className="tsm-state-tint" d={shape.d} fill={tint(item, signal)} />
                        <path className="tsm-state-border" d={shape.d} />
                        {shape.code === "DC" ? <circle className="tsm-state-hit" cx={shape.cx} cy={shape.cy} r={9} /> : null}
                      </g>
                    );
                  })}
                </g>

                <g className="tsm-geo-labels" aria-hidden="true">
                  {US_STATE_PATHS.filter((shape) => !CALLOUT_CODES.has(shape.code)).map((shape) => {
                    const [dx, dy] = LABEL_NUDGE[shape.code] ?? [0, 0];
                    return (
                      <text
                        key={shape.code}
                        x={shape.cx + dx}
                        y={shape.cy + dy}
                        className={`tsm-state-label${selected === shape.code ? " is-selected" : ""}`}
                      >
                        {shape.code}
                      </text>
                    );
                  })}
                </g>

                <g className="tsm-geo-callouts">
                  {CALLOUTS.map((c) => {
                    const item = byCode.get(c.code);
                    if (!item) return null;
                    const isSel = selected === c.code;
                    return (
                      <g
                        key={c.code}
                        className={`tsm-callout${isSel ? " is-selected" : ""}`}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isSel}
                        aria-label={`${item.name}: ${fmt(item.zips)} ZIP codes, ${fmt(item.counties)} counties`}
                        data-callout={c.code}
                        onClick={() => selectState(c.code)}
                        onKeyDown={onKey(c.code)}
                      >
                        <polyline className="tsm-callout-line" points={`${c.x},${c.y} ${c.tx - 26},${c.ty}`} />
                        <circle className="tsm-callout-dot" cx={c.x} cy={c.y} r={3.2} />
                        <rect className="tsm-callout-pill" x={c.tx - 24} y={c.ty - 13} width={48} height={26} rx={13} />
                        <text className="tsm-callout-text" x={c.tx} y={c.ty}>
                          {c.code}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
            <div className="tsm-small-states" role="group" aria-label="Hawaii and other map callouts">
              <span className="tsm-small-label">Map callouts</span>
              {[{ code: "HI" }, ...CALLOUTS].map((c) => {
                const item = byCode.get(c.code);
                if (!item) return null;
                return (
                  <button
                    key={c.code}
                    type="button"
                    className={`tsm-small-pill${selected === c.code ? " is-selected" : ""}`}
                    aria-pressed={selected === c.code}
                    aria-label={`${item.name}: ${fmt(item.zips)} ZIP codes, ${fmt(item.counties)} counties`}
                    onClick={() => selectState(c.code)}
                  >
                    {c.code}
                  </button>
                );
              })}
            </div>
            <p className="tsm-legend">{legend}</p>
            <dl className="tsm-totals">
              <div><dt>US ZIP codes</dt><dd>{fmt(totals.zips)}</dd></div>
              <div><dt>Counties</dt><dd>{fmt(totals.counties)}</dd></div>
              <div><dt>US states</dt><dd>{STATE_COVERAGE.filter((item) => item.code !== "DC").length}</dd></div>
              <div><dt>ZIPs with severe storms</dt><dd>{fmt(totals.stormZips)}</dd></div>
            </dl>
          </div>

          <aside className="tsm-panel" aria-live="polite" aria-labelledby="tsm-panel-title">
            <p className="tsm-panel-kicker">{selectedCity ? "City intelligence" : "State intelligence"} · {state.code}</p>
            <h3 id="tsm-panel-title">{selectedCity ? selectedCity + ", " + state.code : state.name}</h3>
            {viewStats ? (
              <dl className="tsm-stats">
                <div><dt>Active ZIP codes</dt><dd>{fmt(viewStats.zips)}</dd></div>
                <div><dt>Counties</dt><dd>{fmt(selectedCity ? cityCounties.length : state.counties)}</dd></div>
                <div><dt>Housing units</dt><dd>{fmt(viewStats.housingUnits)}</dd></div>
                <div><dt>Owner-occupied units</dt><dd>{fmt(viewStats.ownerOccupiedUnits)}</dd></div>
              </dl>
            ) : null}

            <div className="tsm-block">
              <p className="tsm-block-label">Top covered cities</p>
              {cityButtons(state.topCities)}
            </div>

            {selectedCity && (
              <article className="tsm-city-extraction" id="tsm-city-extraction" ref={cityCardRef} aria-labelledby="tsm-city-title" data-city={selectedCity} data-state={state.code}>
                <p className="tsm-block-label">City data extraction</p>
                <h4 id="tsm-city-title">{selectedCity}, {state.name}</h4>
                <dl className="tsm-city-details">
                  <div><dt>State</dt><dd>{state.name} ({state.code})</dd></div>
                  <div><dt>Region</dt><dd>{selectedRegion?.title ?? (state.code === "WI" && cityCounties.length ? cityCounties[0] + " area" : state.name)}</dd></div>
                  <div><dt>{cityCounties.length > 1 ? "Counties" : "County"}</dt><dd>{cityCounties.join(", ") || state.name}</dd></div>
                  {cityData && <div><dt>ZIP codes</dt><dd>{cityData.zipCodes.join(", ")}</dd></div>}
                </dl>
                {!cityData && (
                  <p className="tsm-wi-note">
                    No separate ZIP aggregate is listed for {selectedCity}. The matching regional card shows the combined area data.
                  </p>
                )}
                <div className="tsm-block">
                  <p className="tsm-block-label">{selectedCity} active trigger signals</p>
                  <ul className="tsm-signals">
                    <li className={signal === "storm" ? "is-focus" : ""}>
                      <span className="tsm-dot tsm-dot-cyan" aria-hidden="true" />
                      <div>
                        <strong>Storm &amp; Hail (NOAA 2025-2026)</strong>
                        <span>
                          {cityData
                            ? fmt(cityData.stormZips) + " of " + fmt(cityData.zips) + " ZIP codes with severe storm events (" + pct(cityData.stormZips, cityData.zips) + "%) · " + fmt(cityData.hailZips) + " ZIP codes with hail · " + fmt(cityData.winterZips) + " ZIP codes with winter weather events"
                            : selectedCity + " is included in the " + (selectedRegion?.title ?? state.name) + " storm & hail feed."}
                        </span>
                      </div>
                    </li>
                    <li className={signal === "roof" ? "is-focus" : ""}>
                      <span className="tsm-dot tsm-dot-amber" aria-hidden="true" />
                      <div>
                        <strong>GPS &amp; Aerial Roof Imaging</strong>
                        <span>
                          GPS &amp; aerial roof imaging for {selectedCity}.{" "}
                          {cityData
                            ? fmt(cityData.housingBuiltBefore2000) + " housing units built before 2000 (" + pct(cityData.housingBuiltBefore2000, cityData.housingUnits) + "% of " + fmt(cityData.housingUnits) + ")."
                            : "See the regional card below for housing coverage."}
                        </span>
                      </div>
                    </li>
                    <li className={signal === "permits" ? "is-focus" : ""}>
                      <span className="tsm-dot tsm-dot-amber" aria-hidden="true" />
                      <div>
                        <strong>Residential Permits</strong>
                        <span>
                          {localForCity(state.localPermits).length
                            ? localForCity(state.localPermits).map((item) => item.area + ": " + fmt(item.count) + " verified residential permits").join(" · ") + ". These figures cover the named area and are not a separate count for " + selectedCity + "."
                            : "No separate verified permit count is listed for " + selectedCity + ". " + selectedCity + " is included in the paid trigger feed."}
                        </span>
                      </div>
                    </li>
                    <li className={signal === "movers" ? "is-focus" : ""}>
                      <span className="tsm-dot tsm-dot-cyan" aria-hidden="true" />
                      <div>
                        <strong>Homeowner &amp; New-Mover Signals</strong>
                        <span>
                          {cityData && fmt(cityData.ownerOccupiedUnits) + " owner-occupied housing units in " + selectedCity + " ZIP codes. "}
                          {selectedRegion
                            ? "Broader regional coverage: " + selectedRegion.stats.filter((item) => item.label.startsWith("New movers") || item.label.startsWith("Foreclosure")).map((item) => item.label + ": " + fmt(item.value)).join(" · ") + "."
                            : localForCity(state.localMovers).map((item) => " Broader-area coverage: " + fmt(item.count) + " " + item.area + ".").join("")}
                          {localForCity(state.localHomeowners).length > 0 && " " + selectedCity + " is included in a combined homeowner trigger dataset."}
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>
                <a className="tsm-cta" href={CITY_CHECKOUT} target="_blank" rel="noopener noreferrer">
                  Unlock {selectedCity} Live Feed — $19.99/mo All 50 States Weekly · 100 full previews
                </a>
                <a className="tsm-city-app-link" href={"https://app.truenorthdata.pro/?" + new URLSearchParams({ state: state.code, city: selectedCity }).toString()}>
                  Open {selectedCity} in the app
                </a>
                <p className="tsm-wi-note">Aggregate coverage only. Property records require a paid subscription and sign-in.</p>
              </article>
            )}

            {state.code === "WI" && (
              <div className="tsm-block tsm-wi-feeds" id="wisconsin-live-feeds">
                <p className="tsm-block-label">Wisconsin live data feeds by region</p>
                {selectedCity && !selectedRegion && (
                  <p className="tsm-wi-note">{selectedCity} is covered through the statewide Wisconsin new-mover feed and the ZIP trigger feed for {cityCounties.join(", ") || state.name}.</p>
                )}
                <div className="tsm-wi-regions">
                  {visibleRegions.map((region) => (
                    <article className={selectedRegion?.id === region.id ? "tsm-wi-region is-active" : "tsm-wi-region"} key={region.id} data-region={region.id}>
                      <h4>{region.title}</h4>
                      <p className="tsm-wi-counties">{region.counties}</p>
                      {cityButtons(region.cities, true)}
                      <dl className="tsm-wi-stats">
                        {region.stats.map((item) => (
                          <div key={item.label}>
                            <dt>{item.label}</dt>
                            <dd>{fmt(item.value)}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className="tsm-wi-note">{region.note}</p>
                    </article>
                  ))}
                </div>
{!selectedCity && (
                <p className="tsm-wi-note">
                  Statewide Wisconsin feeds: 15,292 new movers (Oct-Nov 2026, all 72 counties) and 175,865 commercial parcels.
                  Aggregate coverage only.
                </p>
)}
              </div>
            )}

{!selectedCity && (
            <div className="tsm-block">
              <p className="tsm-block-label">Active trigger signals</p>
              <ul className="tsm-signals">
                <li className={signal === "storm" ? "is-focus" : ""}>
                  <span className="tsm-dot tsm-dot-cyan" aria-hidden="true" />
                  <div>
                    <strong>Storm &amp; Hail (NOAA 2025-2026)</strong>
                    <span>
                      {fmt(state.stormZips)} of {fmt(state.zips)} ZIP codes with severe storm events ({pct(state.stormZips, state.zips)}%) ·{" "}
                      {fmt(state.hailZips)} ZIP codes with hail · {fmt(state.winterZips)} ZIP codes with winter weather events
                    </span>
                  </div>
                </li>
                <li className={signal === "roof" ? "is-focus" : ""}>
                  <span className="tsm-dot tsm-dot-amber" aria-hidden="true" />
                  <div>
                    <strong>GPS &amp; Aerial Roof Imaging</strong>
                    <span>
                      Flags bad, damaged, worn, or aging roofs at exact GPS property coordinates.{" "}
                      {fmt(state.housingBuiltBefore2000)} housing units built before 2000 ({pct(state.housingBuiltBefore2000, state.housingUnits)}% of {fmt(state.housingUnits)}).
                    </span>
                  </div>
                </li>
                <li className={signal === "permits" ? "is-focus" : ""}>
                  <span className="tsm-dot tsm-dot-amber" aria-hidden="true" />
                  <div>
                    <strong>Residential Permits</strong>
                    <span>
                      {state.localPermits.length
                        ? `${fmt(sumLocal(state.localPermits))} verified residential permits: ${state.localPermits.map((p) => `${p.area} ${fmt(p.count)}`).join(", ")}.`
                        : "Covered by the nationwide ZIP trigger feed (storm, winter weather, FEMA risk, and Census housing-age data)."}
                    </span>
                  </div>
                </li>
                <li className={signal === "movers" ? "is-focus" : ""}>
                  <span className="tsm-dot tsm-dot-cyan" aria-hidden="true" />
                  <div>
                    <strong>Homeowner &amp; New-Mover Signals</strong>
                    <span>
                      {state.localMovers.length || state.localHomeowners.length
                        ? [
                            ...state.localMovers.map((m) => `${fmt(m.count)} ${m.area}`),
                            ...state.localHomeowners.map((h) => `${fmt(h.count)} residential homeowner records in the ${h.area}`),
                          ].join(" · ") + "."
                        : `${fmt(state.ownerOccupiedUnits)} owner-occupied housing units in the nationwide ZIP feed, stacked with long-tenure and homeowner triggers.`}
                    </span>
                  </div>
                </li>
              </ul>
            </div>


)}
            <a className="tsm-cta" href="#plans">
              Get {selectedCity ?? state.name} Trigger Data — View Plans
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
