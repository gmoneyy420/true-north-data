import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");
const css = fs.readFileSync(path.join(root, "src/app/globals.css"));
const version = "20261231c-" + crypto.createHash("sha256").update(css).digest("hex").slice(0, 8);
const pattern = /(\/_next\/static\/[^"'\s\\<>]+\.css)(?:\?v=[a-zA-Z0-9-]+)?/g;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (path.relative(out, file) !== "_next" && path.relative(out, file) !== "data") walk(file);
    } else if (entry.name.endsWith(".html") || entry.name.endsWith(".txt")) {
      const original = fs.readFileSync(file, "utf8");
      const updated = original.replace(pattern, "$1?v=" + version);
      if (updated !== original) fs.writeFileSync(file, updated);
    }
  }
}
const homePath = path.join(out, "index.html");
let home = fs.readFileSync(homePath, "utf8");
for (const id of ["tnds-ad-slot-mid", "tnds-ad-slot-footer"]) {
  const opening = '<aside class="tnds-ad-banner" id="' + id + '"';
  const start = home.indexOf(opening);
  if (start === -1) throw new Error("Missing sponsored banner: " + id);
  const inner = home.indexOf('<div class="tnds-ad-content"', start);
  if (inner === -1) throw new Error("Missing sponsored banner content: " + id);
  const marker = "<!-- " + id + ": insert Google AdSense unit or direct sponsor banner into #" + id + "-content -->";
  if (!home.includes(marker)) {
    home = home.slice(0, start) + marker + home.slice(start);
  }
}
fs.writeFileSync(homePath, home);

walk(out);
console.log("Stylesheet cache version:", version);
