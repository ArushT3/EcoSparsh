/*
 * Builds the site: src/pages/*.html + shared partials -> *.html in the repo root.
 *
 * Each page starts with a small header block:
 *   ---
 *   title: Our Mission
 *   description: ...
 *   nav: mission          (which menu item is highlighted)
 *   accent: blue          (colour of the sub-headings: marigold | blue | leaf)
 *   ---
 * Macros available inside pages and partials:
 *   {{include:name}}      src/partials/name.html
 *   {{strand:marigold}}   the three-bead strand, in marigold | blue | leaf | white
 *   {{scene:sunrise}}     the picture in a page header, from scripts/scenes.js
 *   {{thumb:sunrise}}     the same picture as a small, still one, for the guide on the home page
 *   {{heroart}}           the strands of beads filling the right side of the home page hero
 *   {{people}}            100 dots: 12 seniors today, 8 more by 2050
 *   {{dots:1/7}}          a row of dots with the first n filled
 *   {{photo:name}}        a photo in a page header, from src/data/photos.json and images/headers/.
 *                         To go back to the drawn picture, use {{scene:name}} in its place
 *   {{phototile:name}}    the same photo, small, for the guide on the home page
 *   {{person:id}}         photo, name and role from src/data/team.json
 *   {{bio:id}}            the same plus the biography
 *   {{title}} etc.        values from the header block
 */
const fs = require("fs");
const path = require("path");

const scenes = require("./scenes");

const root = path.join(__dirname, "..");
const read = (...p) => fs.readFileSync(path.join(root, "src", ...p), "utf8");
const team = JSON.parse(read("data", "team.json"));
const photos = JSON.parse(read("data", "photos.json"));

const FILL = { marigold: "#F09A36", blue: "#2F8FC4", leaf: "#7ED957", white: "#FFFFFF" };

// Three capsule beads touching along a diagonal, traced from the logo.
const bead = (x, y) => `<path d="M${x} ${y}l35 38"/>`;
const strandPath = bead(62, 62) + bead(174, 157) + bead(286, 252);
const strand = (colour, cls) =>
  `<svg class="${cls}" viewBox="0 0 383 352" fill="none" stroke="${FILL[colour]}" stroke-width="124" stroke-linecap="round" aria-hidden="true" focusable="false">${strandPath}</svg>`;

// Home hero: the logo's strands of beads, laid straight so the words are easy to read.
// Strands sit 146 units apart; each bead is one step (147) along its strand.
function heroArt() {
  // Three strands of touching beads, one per word, running off the right edge. Each word starts with a larger
  // initial, so E, C and O line up down the page.
  // The strands are longer than the viewBox on purpose: they show past it, up to the edge of the hero.
  const strands = [
    { colour: "#F09A36", word: "Empathy", ink: "#072C3D" },
    { colour: "#2479AB", word: "Compassion", ink: "#FFFFFF" },
    { colour: "#7ED957", word: "Outreach", ink: "#072C3D" },
  ];
  const groups = strands.map((s, i) => {
    const y = 62 + 146 * i;
    let d = "";
    for (let k = 0; k <= 17; k++) d += `M${62 + 147 * k} ${y}h52`;
    return `<g class="hero-strand" style="--i:${i + 3}"><path d="${d}" stroke="${s.colour}"/><text x="44" y="${y + 24}" fill="${s.ink}"><tspan class="hero-initial">${s.word[0]}</tspan>${s.word.slice(1)}</text></g>`;
  });
  return `<svg class="hero-art" viewBox="0 0 520 416" preserveAspectRatio="xMinYMid meet" fill="none" stroke-width="124" stroke-linecap="round" aria-hidden="true" focusable="false">${groups.join("")}</svg>`;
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

function getPhoto(name) {
  if (!photos[name]) throw new Error(`Unknown photo "${name}". Add it to src/data/photos.json`);
  return photos[name];
}

const macros = {
  include: (name) => read("partials", `${name}.html`),
  strand: (colour) => strand(colour, "strand"),
  scene: (name) => {
    if (!scenes[name]) throw new Error(`Unknown scene "${name}". See scripts/scenes.js`);
    return scenes[name]();
  },
  photo: (name) => {
    const p = getPhoto(name);
    return `<img class="head-photo" src="images/headers/${name}.jpg" srcset="images/headers/${name}-small.jpg 760w, images/headers/${name}.jpg 1400w" sizes="(min-width: 1024px) 640px, 100vw" width="1400" height="${p.height}" alt="${p.alt}">`;
  },
  phototile: (name) => getPhoto(name) && `<img class="thumb object-cover" src="images/headers/${name}-small.jpg" alt="" width="760" height="507" loading="lazy">`,
  // The same picture, still and without its links, for the home page's guide. It moves a little on hover.
  thumb: (name) => scenes[name]()
    .replace(/<svg class="scene[^"]*" viewBox="[^"]*" preserveAspectRatio="[^"]*"/, `<svg class="thumb" viewBox="${{ sunrise: "690 60 700 490", pillars: "30 0 800 560", signpost: "30 0 800 560" }[name] || "0 0 800 560"}" preserveAspectRatio="xMidYMid slice"`)
    .replace(/role="group" aria-label="[^"]*"/, 'aria-hidden="true" focusable="false"')
    .replace(/<a class="scene-link"[^>]*>/g, "<g>").replace(/<\/a>/g, "</g>"),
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
  vars.accent = vars.accent || "blue";
  let html = render(layout.replace("{{content}}", () => m[2].replace(/<!--[\s\S]*?-->/g, "").trim()), vars);
  // Highlight the current page in the menu.
  html = html.replace(new RegExp(`data-nav="${vars.nav}"`, "g"), `data-nav="${vars.nav}" data-current`);
  html = html.replace(/<a ([^>]*href="([^"#]+)"[^>]*)>/g, (tag, attrs, href) => (href === file && attrs.includes("nav-item") ? `<a ${attrs} aria-current="page">` : tag));
  fs.writeFileSync(path.join(root, file), html);
  console.log("built", file);
}
