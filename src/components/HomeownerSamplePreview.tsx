import { readFile } from "node:fs/promises";
import path from "node:path";

const FILE = "SAMPLE_homeowner_intent_preview_30.csv";

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((v) => v !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) {
    row.push(field);
    if (row.some((v) => v !== "")) rows.push(row);
  }
  return rows;
}

const SIGNAL_LABEL: Record<string, string> = {
  residential_permit: "Residential permit",
  recent_homebuyer_new_mover: "Recent homebuyer",
};

export async function HomeownerSamplePreview() {
  const text = await readFile(path.join(process.cwd(), "public", "data", FILE), "utf8");
  const [header, ...rows] = parseCsv(text);
  const col = (name: string) => header.indexOf(name);
  const idx = {
    signal: col("signal_type"),
    state: col("state"),
    county: col("county"),
    city: col("municipality"),
    date: col("event_date"),
    month: col("event_month"),
    address: col("site_address"),
    trade: col("trade_category"),
    detail: col("project_description"),
  };

  return (
    <div className="glass homeowner-preview">
      <div className="preview-toolbar homeowner-preview-bar">
        <p>
          {rows.length}-row preview · homeowner names and mailing addresses are withheld in this free
          preview and included in paid deliveries where the source provides them.
        </p>
        <a className="btn btn-glass btn-compact" href={`/data/${FILE}`} download>
          Download preview CSV
        </a>
      </div>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Signal</th>
              <th>Date</th>
              <th>Area</th>
              <th>Site address</th>
              <th>Trade / type</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{SIGNAL_LABEL[r[idx.signal]] ?? r[idx.signal]}</td>
                <td>{r[idx.date] || r[idx.month]}</td>
                <td>
                  {r[idx.city]}, {r[idx.county]} County, {r[idx.state]}
                </td>
                <td>{r[idx.address]}</td>
                <td>{r[idx.trade].replace(/_/g, " ")}</td>
                <td className="detail-cell">{r[idx.detail].slice(0, 110)}{r[idx.detail].length > 110 ? "…" : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
