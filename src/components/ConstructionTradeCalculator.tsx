"use client";

import { useState, type ReactNode } from "react";
import { copyText } from "@/lib/inquiryMailto";
import { DEFAULT_ESTIMATE_MARGIN, TRADES, type TradeId } from "@/lib/constructionTrades";

type CustomItem = { id: number; label: string; quantity: string; unit: string; rate: string };
type Row = { label: string; basis: string; quantity: number; unit: string; rate: number; amount: number };

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const money = (n: number) => currency.format(n);
const num = (n: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n);
const cents = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
const parsed = (s: string) => (s.trim() === "" ? 0 : Number(s));
const validNumber = (s: string, max = 1000000) => {
  const n = parsed(s);
  return Number.isFinite(n) && n >= 0 && n <= max;
};

export function TradeSelector({ value, onChange }: { value: TradeId; onChange: (trade: TradeId) => void }) {
  return (
    <div className="ec-panel ec-trade-selector">
      <div className="ec-field">
        <label className="ec-label" htmlFor="ec-trade">Construction Trade</label>
        <select id="ec-trade" value={value} onChange={(event) => onChange(event.target.value as TradeId)}>
          {(Object.keys(TRADES) as TradeId[]).map((id) => (
            <option key={id} value={id}>{TRADES[id].label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function ConstructionTradeCalculator({
  trade,
  selector,
  intro,
}: {
  trade: TradeId;
  selector: ReactNode;
  intro: ReactNode;
}) {
  const config = TRADES[trade];
  const custom = trade === "custom";
  const [optionIndex, setOptionIndex] = useState(0);
  const option = config.options[optionIndex];
  const [quantity, setQuantity] = useState("");
  const [customUnit, setCustomUnit] = useState("");
  const [materialOverride, setMaterialOverride] = useState("");
  const [laborOverride, setLaborOverride] = useState("");
  const [prep, setPrep] = useState(false);
  const [disposal, setDisposal] = useState(false);
  const [permits, setPermits] = useState(false);
  const [customPrep, setCustomPrep] = useState("");
  const [customDisposal, setCustomDisposal] = useState("");
  const [customPermit, setCustomPermit] = useState("");
  const [condition, setCondition] = useState("none");
  const [extras, setExtras] = useState<Record<number, string>>({});
  const [items, setItems] = useState<CustomItem[]>([]);
  const [nextId, setNextId] = useState(1);
  const [margin, setMargin] = useState(String(DEFAULT_ESTIMATE_MARGIN));
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  const unit = custom ? customUnit.trim() || "units" : option.unit;
  const qtyValid = validNumber(quantity) && (!option.whole || Number.isInteger(parsed(quantity)));
  const qty = qtyValid ? parsed(quantity) : 0;
  const material = parsed(materialOverride === "" && !custom ? String(option.material) : materialOverride);
  const labor = parsed(laborOverride === "" && !custom ? String(option.labor) : laborOverride);
  const prepRate = custom ? parsed(customPrep) : option.prep;
  const disposalFee = custom ? parsed(customDisposal) : option.disposal;
  const permitFee = custom ? parsed(customPermit) : option.permit;

  let valid = qtyValid && [materialOverride, laborOverride, customPrep, customDisposal, customPermit].every((v) => validNumber(v)) && validNumber(margin, 500);
  const extraRows: Row[] = [];
  (config.extras ?? []).forEach((extra, index) => {
    if (trade === "siding" && /underlayment|ice.{0,5}(water|shield)|ridge|roofing/i.test(extra.label)) return;
    const value = extras[index];
    if (value === undefined) return;
    const ok = validNumber(value);
    valid = valid && ok;
    const n = ok ? parsed(value) : 0;
    extraRows.push({ label: extra.label, basis: "Additional scope", quantity: n, unit: extra.unit, rate: extra.rate, amount: cents(n * extra.rate) });
  });
  const customRows: Row[] = items.map((item, index) => {
    const ok = validNumber(item.quantity) && validNumber(item.rate);
    valid = valid && ok;
    const n = ok ? parsed(item.quantity) : 0;
    const rate = ok ? parsed(item.rate) : 0;
    return { label: item.label.trim() || "Custom item " + (index + 1), basis: "Custom line item", quantity: n, unit: item.unit.trim() || "units", rate, amount: cents(n * rate) };
  });

  const active = valid && (qty > 0 || customRows.some((r) => r.quantity > 0 && r.rate > 0) || extraRows.some((r) => r.quantity > 0));
  const materialQty = qty * (1 + option.waste / 100);
  const materialAmount = cents(materialQty * material);
  const laborAmount = cents(qty * labor);
  const damagePct = condition === "minor" ? 5 : condition === "moderate" ? 10 : condition === "severe" ? 20 : 0;
  const stormDamage = condition === "minor" || condition === "moderate" || condition === "severe";
  const wearPct = condition === "wear" ? 10 : 0;
  const repairBase = materialAmount + laborAmount;
  const damageAmount = cents(repairBase * damagePct / 100);
  const wearAmount = cents(repairBase * wearPct / 100);

  const make = (label: string, basis: string, n: number, u: string, rate: number): Row => ({
    label, basis, quantity: n, unit: u, rate, amount: cents(n * rate),
  });

  let rows: Row[] = [
    make("Materials", option.label + (option.waste ? " · includes " + option.waste + "% waste" : ""), materialQty, unit, material),
    make("Installation Labor", option.label, qty, unit, labor),
    make("Demolition & Preparation", prep ? "Included" : "Not included", prep ? qty : 0, unit, prep ? prepRate : 0),
    make("Disposal & Haul-Away", disposal ? "Included" : "Not included", disposal && active ? 1 : 0, "job", disposal ? disposalFee : 0),
    make("Permits & Inspection", permits ? "Included" : "Not included", permits && active ? 1 : 0, "job", permits ? permitFee : 0),
    make("Storm / Damage Repairs", stormDamage ? damagePct + "% of materials & labor" : "Not selected", stormDamage && active ? 1 : 0, "job", damageAmount),
    make("Wear & Tear Repairs", wearPct ? wearPct + "% of materials & labor" : "Not selected", wearPct && active ? 1 : 0, "job", wearAmount),
    ...extraRows,
    ...customRows,
  ];
  if (!active) rows = rows.map((r) => ({ ...r, quantity: 0, rate: 0, amount: 0 }));

  const subtotal = cents(rows.reduce((sum, r) => sum + r.amount, 0));
  const overhead = active ? cents(subtotal * parsed(margin) / 100) : 0;
  const total = cents(subtotal + overhead);

  const text = [
    "TRUE NORTH DATA SERVICES",
    "Contractor Estimate — Itemized Breakdown",
    "",
    "Trade: " + config.label,
    "Work: " + option.label,
    "Quantity: " + num(qty) + " " + unit,
    "",
    ...rows.map((r) => r.label + ": " + money(r.amount) + " (" + num(r.quantity) + " " + r.unit + " × " + money(r.rate) + ")"),
    "",
    "Direct Job Cost Subtotal: " + money(subtotal),
    "Overhead & Profit Margin (" + (active ? parsed(margin) : 0) + "%): " + money(overhead),
    "Estimated Total: " + money(total),
    "",
    "Planning estimates only. Customize to local supplier and labor rates. Not a binding quote.",
  ].join("\n");

  function numberField(id: string, label: string, value: string, onChange: (v: string) => void, placeholder = "0", max = 1000000, whole = false) {
    return (
      <div className="ec-field">
        <label className="ec-label" htmlFor={id}>{label}</label>
        <input
          id={id}
          type="number"
          inputMode={whole ? "numeric" : "decimal"}
          min={0}
          max={max}
          step={whole ? 1 : "any"}
          value={value}
          placeholder={placeholder}
          aria-invalid={!validNumber(value, max) || (whole && !Number.isInteger(parsed(value)))}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    );
  }

  function updateItem(id: number, patch: Partial<CustomItem>) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item));
  }

  return (
    <section className="ec-section" id="estimate-calculator" aria-labelledby="estimate-calculator-title">
      <div className="ec-bg" aria-hidden="true" />
      <div className="ec-inner">
        {intro}
        {selector}
        <div className="ec-grid">
          <div className="ec-panel ec-controls">
            <div className="ec-panel-head"><h3>Project Details</h3><span>01 / Scope</span></div>

            {!custom && (
              <div className="ec-field">
                <label className="ec-label" htmlFor="ct-work">Work / Material Type</label>
                <select id="ct-work" value={optionIndex} onChange={(e) => {
                  const index = Number(e.target.value);
                  setQuantity("");
                  setExtras({});
                  setOptionIndex(index);
                  setMaterialOverride("");
                  setLaborOverride("");
                }}>
                  {config.options.map((o, index) => <option key={o.label} value={index}>{o.label} ({o.unit})</option>)}
                </select>
              </div>
            )}

            {custom && (
              <div className="ec-field">
                <label className="ec-label" htmlFor="ct-unit">Unit Label</label>
                <input id="ct-unit" type="text" maxLength={30} placeholder="e.g. hours, sq ft, units" value={customUnit} onChange={(e) => setCustomUnit(e.target.value)} />
              </div>
            )}

            {numberField("ct-quantity", "Quantity (" + unit + ")", quantity, (v) => {
              setExtras((current) => {
                const next = { ...current };
                for (const key of Object.keys(next)) {
                  if (next[Number(key)] === quantity || next[Number(key)] === "") next[Number(key)] = v;
                }
                return next;
              });
              setQuantity(v);
            }, "0", 1000000, !!option.whole)}

            <div className="ec-trade-pair">
              {numberField("ct-material", "Material rate per " + unit, custom ? materialOverride : materialOverride, setMaterialOverride, custom ? "0.00" : option.material.toFixed(2))}
              {numberField("ct-labor", "Labor rate per " + unit, laborOverride, setLaborOverride, custom ? "0.00" : option.labor.toFixed(2))}
            </div>
            <p className="ec-help ec-trade-help">
              {custom ? "Enter your own direct material and labor costs, or add custom line items below. Overhead and profit is added once below; set it to 0 if your rates already include it." : "Leave rate fields blank to use the planning rates shown, or enter your own rates."}
            </p>

            <fieldset className="ec-field ec-fieldset">
              <legend className="ec-label">Add-Ons / Scope</legend>
              <div className="ec-addons">
                {[
                  { label: "Demolition & Preparation", checked: prep, set: setPrep },
                  { label: "Disposal & Haul-Away", checked: disposal, set: setDisposal },
                  { label: "Permits & Inspection", checked: permits, set: setPermits },
                ].map((a) => (
                  <label key={a.label} className={"ec-addon" + (a.checked ? " is-selected" : "")}>
                    <input type="checkbox" checked={a.checked} onChange={(e) => a.set(e.target.checked)} />
                    <span>{a.label}</span>
                  </label>
                ))}
                {(config.extras ?? []).filter((extra) => (extra.unit === unit || extra.unit === "unit") && !(trade === "siding" && /underlayment|ice.{0,5}(water|shield)|ridge|roofing/i.test(extra.label))).map((extra) => {
                  const index = (config.extras ?? []).indexOf(extra);
                  const checked = extras[index] !== undefined;
                  return (
                    <label key={extra.label} className={"ec-addon" + (checked ? " is-selected" : "")}>
                      <input type="checkbox" checked={checked} onChange={(e) => {
                        const enabled = e.target.checked;
                        setExtras((current) => {
                          const next = { ...current };
                          if (enabled) next[index] = quantity;
                          else delete next[index];
                          return next;
                        });
                      }} />
                      <span>{extra.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {(config.extras ?? []).map((extra, index) => extras[index] === undefined ? null : (
              <div key={extra.label}>
                {numberField("ct-extra-" + index, extra.label + " (" + extra.unit + ")", extras[index], (v) => setExtras((current) => ({ ...current, [index]: v })))}
              </div>
            ))}

            {custom && prep && numberField("ct-prep", "Demolition & preparation rate per " + unit, customPrep, setCustomPrep, "0.00")}
            {custom && disposal && numberField("ct-disposal", "Disposal & haul-away cost", customDisposal, setCustomDisposal, "0.00")}
            {custom && permits && numberField("ct-permit", "Permit & inspection cost", customPermit, setCustomPermit, "0.00")}

            <div className="ec-field">
              <label className="ec-label" htmlFor="ct-condition">Damage / Existing Condition</label>
              <select id="ct-condition" value={condition} onChange={(e) => setCondition(e.target.value)}>
                <option value="none">No additional repair needed</option>
                <option value="minor">Minor storm / damage repairs (+5%)</option>
                <option value="moderate">Moderate storm / damage repairs (+10%)</option>
                <option value="severe">Severe storm / damage repairs (+20%)</option>
                <option value="wear">Normal wear &amp; tear repairs (+10%)</option>
              </select>
            </div>

            <fieldset className="ec-field ec-fieldset">
              <legend className="ec-label">Custom Line Items</legend>
              <div className="ec-custom-list">
                {items.map((item, index) => (
                  <div className="ec-custom-item" key={item.id} data-testid="custom-item">
                    <div className="ec-field">
                      <label className="ec-label" htmlFor={"ct-item-label-" + item.id}>Description</label>
                      <input id={"ct-item-label-" + item.id} type="text" maxLength={120} value={item.label} placeholder="Work or material description" onChange={(e) => updateItem(item.id, { label: e.target.value })} />
                    </div>
                    <div className="ec-custom-grid">
                      {numberField("ct-item-qty-" + item.id, "Quantity", item.quantity, (v) => updateItem(item.id, { quantity: v }))}
                      <div className="ec-field">
                        <label className="ec-label" htmlFor={"ct-item-unit-" + item.id}>Unit</label>
                        <input id={"ct-item-unit-" + item.id} type="text" maxLength={30} value={item.unit} placeholder="units" onChange={(e) => updateItem(item.id, { unit: e.target.value })} />
                      </div>
                      {numberField("ct-item-rate-" + item.id, "Rate ($)", item.rate, (v) => updateItem(item.id, { rate: v }))}
                    </div>
                    <button type="button" className="ec-action-btn" onClick={() => setItems((current) => current.filter((x) => x.id !== item.id))}>
                      Remove custom item {index + 1}
                    </button>
                  </div>
                ))}
                <button type="button" className="ec-action-btn" onClick={() => {
                  setItems((current) => [...current, { id: nextId, label: "", quantity: "", unit: "", rate: "" }]);
                  setNextId((id) => id + 1);
                }}>Add Custom Line Item</button>
              </div>
            </fieldset>

            {numberField("ct-margin", "Overhead & Profit Margin (%)", margin, setMargin, "20", 500)}

            {!valid && (
              <p className="ec-help ec-error" role="alert">
                {option.whole
                  ? "Enter non-negative values, a whole number of units for this work, and a margin up to 500%. The estimate is $0 until corrected."
                  : "Enter non-negative quantities and rates up to 1,000,000, and a margin up to 500%. The estimate is $0 until corrected."}
              </p>
            )}
          </div>

          <div className="ec-panel ec-results">
            <div className="ec-panel-head"><h3>Detailed Job Breakdown</h3><span>02 / Live estimate</span></div>
            <p className="ec-summary">{config.label} <span aria-hidden="true">·</span> {num(qty)} {unit}</p>
            {!active && <p className="ec-help" data-testid="estimate-empty-prompt">Enter job details above to calculate live line-item pricing</p>}
            <table className="ec-table">
              <caption className="sr-only">Itemized estimate for {config.label}</caption>
              <thead><tr><th scope="col">Category &amp; basis</th><th scope="col">Qty</th><th scope="col">Unit rate</th><th scope="col">Subtotal</th></tr></thead>
              <tbody>
                {rows.map((r, index) => (
                  <tr key={index}>
                    <th scope="row"><span className="ec-line-label">{r.label}</span><span className="ec-basis">{r.basis}</span></th>
                    <td data-label="Qty">{num(r.quantity)} {r.unit}</td>
                    <td data-label="Unit rate">{money(r.rate)}</td>
                    <td data-label="Subtotal">{money(r.amount)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="ec-subtotal"><th scope="row">Direct Job Cost Subtotal</th><td /><td /><td>{money(subtotal)}</td></tr>
                <tr>
                  <th scope="row">Overhead &amp; Profit Margin ({active ? parsed(margin) : 0}%)</th>
                  <td data-label="Qty">{active ? 1 : 0}</td>
                  <td data-label="Unit rate">{active ? parsed(margin) : 0}%</td>
                  <td data-label="Subtotal">{money(overhead)}</td>
                </tr>
              </tfoot>
            </table>
            <div className="ec-total"><span>Estimated Job Total</span><strong data-testid="estimate-total">{money(total)}</strong></div>
            <p className="sr-only" aria-live="polite">Estimated total {money(total)}</p>
            <button className="ec-copy" type="button" disabled={!active} onClick={async () => setCopyStatus(await copyText(text) ? "copied" : "failed")}>
              {copyStatus === "copied" ? "Copied!" : "Copy Detailed Estimate"}
            </button>
            {copyStatus === "failed" && <div className="ec-copy-fallback"><textarea readOnly aria-label="Plain-text estimate" value={text} /></div>}
            <button className="ec-copy ec-print" type="button" disabled={!active} onClick={() => window.print()}>Print / Save PDF</button>
            <p className="ec-disclaimer">These figures are planning estimates and can be customized to local supplier and labor rates. Obtain an on-site quote before starting work.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
