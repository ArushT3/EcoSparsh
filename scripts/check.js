/* Checks the built pages: old names, leftover macros, broken links, missing images and alt text. */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const pages = fs.readdirSync(root).filter((f) => f.endsWith(".html"));
const html = Object.fromEntries(pages.map((p) => [p, fs.readFileSync(path.join(root, p), "utf8")]));
const problems = [];
const banned = [/EcoSparsh/, /Eco Sparsh/, /Sunandi/i, /Sunidhi/i, /placeholder/i, /\{\{/, /Our Approach/i];

for (const p of pages) {
  const h = html[p];
  for (const b of banned) if (b.test(h)) problems.push(`${p}: contains ${b}`);
  const ids = [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids)) if (ids.filter((x) => x === id).length > 1) problems.push(`${p}: duplicate id ${id}`);
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${p}: needs exactly one h1`);
  for (const [, url] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(url)) continue;
    const [file, hash] = url.split("#");
    const target = file || p;
    if (!fs.existsSync(path.join(root, target))) problems.push(`${p}: missing ${target}`);
    else if (hash && !new RegExp(`\\sid="${hash}"`).test(html[target] || "")) problems.push(`${p}: no #${hash} in ${target}`);
  }
  for (const [tag] of h.matchAll(/<img [^>]*>/g)) if (!/\salt="/.test(tag)) problems.push(`${p}: image without alt: ${tag}`);
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`${pages.length} pages OK`);
