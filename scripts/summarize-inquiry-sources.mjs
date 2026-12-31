import { readFile } from "node:fs/promises";

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  text = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') { field += '"'; i++; }
      else quoted = !quoted;
    } else if (c === "," && !quoted) { row.push(field); field = ""; }
    else if ((c === "\n" || c === "\r") && !quoted) {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); if (row.some(Boolean)) rows.push(row);
      row = []; field = "";
    } else field += c;
  }
  if (quoted) throw new Error("Unclosed CSV field");
  row.push(field); if (row.some(Boolean)) rows.push(row);
  return rows;
}

const file = process.argv[2];
if (!file) { console.error("Usage: node scripts/summarize-inquiry-sources.mjs inquiries.csv"); process.exit(1); }
const [header, ...rows] = parseCsv(await readFile(file, "utf8"));
const index = header?.findIndex((value) => value.trim().toLowerCase() === "source") ?? -1;
if (index < 0) { console.error("CSV must contain a source column."); process.exit(1); }
const counts = new Map();
for (const row of rows) {
  const source = row[index]?.trim() || "unknown";
  counts.set(source, (counts.get(source) || 0) + 1);
}
for (const [source, count] of [...counts].sort((a, b) => b[1] - a[1])) {
  console.log(JSON.stringify({ source, inquiries: count }));
}
console.log(JSON.stringify({ total: rows.length }));