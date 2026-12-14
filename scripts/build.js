/*
 * Builds the site: src/pages/*.html + shared partials -> *.html in the repo root.
 *
 * Each page starts with a small header block:
 *   ---
 *   title: Our Mission
 *   description: ...
 *   nav: mission          (which menu item is highlighted)
 *   ---
 * Macros available inside pages and partials:
 *   {{include:name}}      src/partials/name.html
 *   {{strand:marigold}}   the three-bead strand, in marigold | blue | leaf | white
 *   {{banner:marigold}}   the large strand used at the side of page headers
 *   {{heroart}}           the strands of beads filling the right side of the home page hero
 *   {{people}}            100 dots: 12 seniors today, 8 more by 2050
 *   {{dots:1/7}}          a row of dots with the first n filled
 *   {{person:id}}         photo, name and role from src/data/team.json
 *   {{bio:id}}            the same plus the biography
 *   {{title}} etc.        values from the header block
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const read = (...p) => fs.readFileSync(path.join(root, "src", ...p), "utf8");
const team = JSON.parse(read("data", "team.json"));

const FILL = { marigold: "#F09A36", blue: "#2F8FC4", leaf: "#7ED957", white: "#FFFFFF" };

// Three capsule beads touching along a diagonal, traced from the logo.
const bead = (x, y) => `<path d="M${x} ${y}l35 38"/>`;
const strandPath = bead(62, 62) + bead(174, 157) + bead(286, 252);
const strand = (colour, cls) =>
  `<svg class="${cls}" viewBox="0 0 383 352" fill="none" stroke="${FILL[colour]}" stroke-width="124" stroke-linecap="round" aria-hidden="true" focusable="false">${strandPath}</svg>`;

// Home hero: the logo's lattice of beads, carried on past the edge of the page.
// Each strand sits 188 units below the last; each bead is one step (112, 95) along it.
function heroArt() {
  const strands = [
    { row: -3, from: 5, colour: "#114A62" },
    { row: -2, from: 3, colour: "#0F455C" },
    { row: -1, from: 1, colour: "#14526C" },
    { row: 0, from: 0, colour: "#F09A36", word: "Empathy", ink: "#072C3D" },
    { row: 1, from: -1, colour: "#2479AB", word: "Compassion", ink: "#FFFFFF" },
    { row: 2, from: -1, colour: "#7ED957", word: "Outreach", ink: "#072C3D" },
    { row: 3, from: -1, colour: "#14526C" },
  ];
  const groups = strands.map((s, i) => {
    const at = (k) => [207 + 112 * k, 98 + 95 * k + 188 * s.row];
    let d = "";
    for (let k = s.from; k <= 8; k++) d += `M${at(k).join(" ")}l35 38`;
    const [x, y] = at(s.from + 1);
    const word = s.word ? `<text transform="translate(${x + 17} ${y + 19}) rotate(40.3)" fill="${s.ink}">${s.word}</text>` : "";
    return `<g class="hero-strand" style="--i:${i};--dir:${i % 2 ? 1 : -1}"><path d="${d}" stroke="${s.colour}"/>${word}</g>`;
  });
  return `<svg class="hero-art" viewBox="20 0 740 700" preserveAspectRatio="xMinYMid slice" fill="none" stroke-width="124" stroke-linecap="round" aria-hidden="true" focusable="false">${groups.join("")}</svg>`;
}

function avatar(p, cls) {
  if (p.photo) return `<img class="${cls}" src="images/team/${p.photo}" alt="" width="320" height="320" loading="lazy">`;
  const initials = p.name.replace(/^(Dr|Prof)\.? /, "").split(" ").filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]);
  return `<span class="${cls} avatar-initials" aria-hidden="true">${initials[0]}${initials[initials.length - 1]}</span>`;
}
function getPerson(id) {
  if (!team[id]) throw new Error(`Unknown person "${id}". Add them to src/data/team.json`);
  return team[id];
}

const macros = {
  include: (name) => read("partials", `${name}.html`),
  strand: (colour) => strand(colour, "strand"),
  banner: (colour) => strand(colour, "banner-strand"),
  heroart: () => heroArt(),
  people: () =>
    Array.from({ length: 100 }, (_, i) =>
      i < 12 ? '<i class="is-now"></i>' : i < 20 ? `<i class="is-2050" style="--n:${i - 12}"></i>` : "<i></i>"
    ).join(""),
  dots: (spec) => {
    const [on, all] = spec.split("/").map(Number);
    return Array.from({ length: all }, (_, i) => `<i${i < on ? ' class="on"' : ""}></i>`).join("");
  },
  person: (id) => {
    const p = getPerson(id);
    return `<div class="person">${avatar(p, "avatar")}<div><p class="person-name">${p.name}</p><p class="person-role">${p.role}</p></div></div>`;
  },
  bio: (id) => {
    const p = getPerson(id);
    return `<article class="bio" id="${id}">${avatar(p, "avatar avatar-lg")}<div><h3>${p.name}</h3><p class="person-role">${p.role}</p><p class="mt-2">${p.bio}</p></div></article>`;
  },
};

function render(text, vars) {
  for (let pass = 0; pass < 5 && /\{\{/.test(text); pass++) {
    text = text.replace(/\{\{([\w-]+)(?::([^}]+))?\}\}/g, (whole, name, arg) => {
      if (macros[name]) return macros[name](arg && arg.trim());
      if (name in vars) return vars[name];
      throw new Error(`Unknown macro ${whole}`);
    });
  }
  return text;
}

const layout = read("partials", "layout.html");
for (const file of fs.readdirSync(path.join(root, "src", "pages"))) {
  if (!file.endsWith(".html")) continue;
  const m = read("pages", file).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file} is missing its header block`);
  const vars = Object.fromEntries(m[1].split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]));
  vars.pagetitle = file === "index.html" ? vars.title : `${vars.title} | ECO Sparsh`;
  // Sub-headings take the colour of the page's banner strand.
  vars.accent = (m[2].match(/\{\{banner:(\w+)\}\}/) || [, "blue"])[1];
  let html = render(layout.replace("{{content}}", () => m[2].replace(/<!--[\s\S]*?-->/g, "").trim()), vars);
  // Highlight the current page in the menu.
  html = html.replace(new RegExp(`data-nav="${vars.nav}"`, "g"), `data-nav="${vars.nav}" data-current`);
  html = html.replace(/<a ([^>]*href="([^"#]+)"[^>]*)>/g, (tag, attrs, href) => (href === file && attrs.includes("nav-item") ? `<a ${attrs} aria-current="page">` : tag));
  fs.writeFileSync(path.join(root, file), html);
  console.log("built", file);
}
