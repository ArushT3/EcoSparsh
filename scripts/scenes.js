/*
 * The pictures in the page headers. Every one is drawn from the logo's bead (a line with round
 * ends), so they belong together. Use {{scene:name}} in a page header; the names are at the bottom.
 *
 * Moving parts are wrapped in part(), which takes one of the classes in src/css/style.css:
 *   s-rise (comes up from below), s-bloom (opens out from its own centre), s-drop (comes down),
 *   s-drive (rolls in from the left). `i` sets the order they arrive in.
 * The rest are small movements that play once the picture is up, then stop (see style.css):
 *   s-nod, s-wave, s-palm (heads, arms, hands), s-rustle, s-flap, s-hang, s-fall (leaves and flags),
 *   s-turn (a full turn or less into place), s-rock, s-beat, s-roll, s-hop, s-walk, s-step, s-tap and so on.
 * They turn around their own 0,0, so put them inside at(x, y, ...) with x, y on the joint. Anything
 * rooted (trunks, stems, posts, forearms) stays still.
 */
const C = {
  marigold: "#F09A36", amber: "#FFB45C", peach: "#FFD9A8", rust: "#C76A00",
  blue: "#2F8FC4", sky: "#8CC7E6", mist: "#CFE7F4", deepblue: "#1B658F",
  leaf: "#7ED957", moss: "#57B52F", forest: "#1C7A3E", mint: "#C9EFB8",
  skin1: "#F2C08C", skin2: "#C98A55", skin3: "#9C6238", silver: "#A9BCC6",
  white: "#FFFFFF", ink: "#0A3A4F", dusk1: "#114A62", dusk2: "#0F455C", dusk3: "#185A76",
};
const r1 = (n) => Math.round(n * 10) / 10;
const seg = (x1, y1, x2, y2) => `M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`;
const line = (d, w, colour) => `<path d="${d}" stroke="${colour}" stroke-width="${w}"/>`;
const bead = (x1, y1, x2, y2, w, colour) => line(seg(x1, y1, x2, y2), w, colour);
const dot = (x, y, r, colour) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${colour}"/>`;
const at = (x, y, inner, more = "") => `<g transform="translate(${r1(x)} ${r1(y)})${more}">${inner}</g>`;
const part = (cls, i, inner, style = "") => `<g class="${cls}" style="--i:${i};${style}">${inner}</g>`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

// n beads pointing outwards around a circle, from radius a to radius b. `twist` slants them.
function ring(n, a, b, w, colour, { from = 0, sweep = 360, twist = 0 } = {}) {
  const rad = (deg) => (deg * Math.PI) / 180;
  const d = range(n, (i) => {
    const t = from + (sweep * i) / n;
    return seg(a * Math.cos(rad(t)), a * Math.sin(rad(t)), b * Math.cos(rad(t + twist)), b * Math.sin(rad(t + twist)));
  }).join("");
  return line(d, w, colour);
}

// Turns the picture `inner`, drawn in the usual coordinates, around the joint at x, y.
const joint = (x, y, cls, i, inner, style) => at(x, y, part(cls, i, at(-x, -y, inner), style));

const svg = (cls, box, align, inner, attrs = 'aria-hidden="true" focusable="false"') =>
  `<svg class="scene ${cls}" viewBox="${box}" preserveAspectRatio="${align} meet" fill="none" stroke-linecap="round" stroke-linejoin="round" ${attrs}>${inner}</svg>`;
const scene = (inner, attrs) => svg("", "0 0 800 560", "xMidYMid", inner, attrs);

// On the Horizon: the sun comes up over three strands, its light spreading in beams that fade out.
function sunrise() {
  const light = `<radialGradient id="light" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="460"><stop offset=".3" stop-color="${C.amber}"/><stop offset=".55" stop-color="${C.marigold}" stop-opacity=".7"/><stop offset="1" stop-color="${C.marigold}" stop-opacity="0"/></radialGradient>`;
  const beams = light + `<g fill="url(#light)">${range(21, (i) => `<path transform="rotate(${157.5 + i * 11.25})" d="M120 -7L470 -26V26L120 7Z"/>`).join("")}</g>`;
  const rays = part("s-bloom", 1, part("s-turn", 0, beams, "--turn:-22.5deg"));
  const strand = (y, w, colour, shift, i) =>
    part("s-rise", i, part("s-flow", 0, line(range(32, (k) => seg(-1500 + k * w * 1.75 + shift, y, -1500 + k * w * 1.75 + shift + w * 0.8, y)).join(""), w, colour), `--dir:${i % 2 ? 1 : -1}`) + bead(-1500, y + w * 0.3, 2900, y + w * 0.3, w * 0.55, colour));
  return svg("scene-wide", "0 0 1440 560", "xMaxYMax",
    at(1040, 440, part("s-rise", 0, rays + dot(0, 0, 138, C.marigold) + dot(0, 0, 104, C.amber))) +
    strand(470, 86, C.blue, 0, 0) + strand(530, 92, C.deepblue, 70, 1) + strand(590, 98, C.leaf, 20, 2));
}

// A strip of ground that runs the full width of the header, behind the words too.
const ground = (y, colour) => `<path d="M-2400 ${y}H3200V1600H-2400Z" fill="${colour}"/>`;

// Projects: the Rashmi Sarathi care van on its way, past seniors at an activity session.
function van() {
  const tree = (x, h, r) => bead(x, 490, x, 490 - h, 18, C.dusk3) + bead(x, 490 - h - r * 0.7, x, 490 - h, r * 2, C.dusk1);
  const bunting = line("M-1500 34Q-1290 100 -1080 34T-660 34T-240 34T180 34T600 34T1020 34T1440 34", 5, C.dusk3) +
    range(49, (i) => {
      const u = (i % 7) / 7 + 1 / 14, n = Math.floor(i / 7), x = -1500 + (n + u) * 420, y = 34 + (n % 2 ? -1 : 1) * 132 * u * (1 - u);
      return at(x, y, part("s-hang", i % 7, bead(0, 12, 0, 34, 20, [C.marigold, C.leaf, C.sky][i % 3])));
    }).join("");
  const cheer = (x, y, s, body, skin, hair) => at(x, y,
    [-1, 1].map((d) => at(d * 72, 150, bead(0, 0, d * 56, -110, 44, body) + bead(d * 58, -114, d * 68, -194, 34, skin))).join("") + bead(0, 175, 0, 340, 190, body) + dot(0, 0, 66, skin) + hair, ` scale(${s})`);
  const glass = "M405 262Q405 246 421 246H519Q535 246 535 262V332H405Z", cab = "M655 246H672Q686 246 694 258L738 332H655Z";
  const body = `<path d="M362 250Q362 206 406 206H668Q700 206 717 232L764 316Q806 324 806 366V436Q806 458 784 458H384Q362 458 362 436Z" fill="${C.white}"/>` +
    `<path d="M362 408H806V436Q806 458 784 458H384Q362 458 362 436Z" fill="${C.marigold}"/>` +
    `<clipPath id="glass"><path d="${glass}"/><path d="${cab}"/></clipPath><path d="${glass}${cab}M560 262Q560 246 576 246H614Q630 246 630 262V332H560Z" fill="${C.sky}"/>` +
    `<g clip-path="url(#glass)">${at(470, 296, person(0, 0, 0.44, C.leaf, C.skin2, bun("#56636B")))}${at(688, 300, person(0, 0, 0.4, C.deepblue, C.skin3, crop(C.ink)))}</g>` +
    line(seg(547, 246, 547, 440) + seg(642, 246, 642, 440), 4, C.mist) + bead(612, 366, 624, 366, 9, C.ink) + bead(792, 372, 792, 384, 20, C.amber) +
    `<path d="M470 398C424 368 436 342 454 346Q466 348 470 360Q474 348 486 346C504 342 516 368 470 398Z" fill="${C.rust}"/>`;
  const wheel = (x) => at(x, 456, dot(0, 0, 46, "#072C3D") + part("s-roll", 0, dot(0, 0, 24, C.mist) + line("M-13 0H13M0 -13V13", 6, C.dusk3)));
  return scene(bunting + tree(330, 120, 58) + tree(-60, 90, 46) + tree(850, 140, 64) +
    at(28, 34, part("s-rise", 1, cheer(92, 290, 0.6, C.leaf, C.skin2, crop(C.silver))) + part("s-rise", 2, cheer(258, 312, 0.56, C.blue, C.skin1, bun(C.silver))), " scale(0.93)") +
    ground(486, C.dusk3) + line(range(48, (i) => seg(-1500 + i * 92, 536, -1456 + i * 92, 536)).join(""), 12, C.peach) +
    at(28, 34, part("s-drive", 0, part("s-hop", 0, body) + wheel(456) + wheel(704)), " scale(0.93)"));
}

// `i` sets when the head nods, and which way first. Pass null to keep it still.
const person = (x, y, size, body, head, hair = "", i = 0) =>
  at(x, y, bead(0, 175, 0, 900, 190, body) + (i === null ? dot(0, 0, 66, head) + hair : joint(0, 70, "s-nod", i, dot(0, 0, 66, head) + hair, `--dir:${i % 2 ? -1 : 1}`)), ` scale(${size})`);
const bun = (colour) => dot(0, -74, 27, colour) + `<path d="M-52 -16A54 54 0 0 1 52 -16" stroke="${colour}" stroke-width="30"/>`;
const crop = (colour) => `<path d="M-50 -20A54 54 0 0 1 50 -20" stroke="${colour}" stroke-width="28"/>`;

// Mission: a senior and a caregiver walk home hand in hand, up a path to a lit house where friends wave.
function hill() {
  const fill = (d, colour) => `<path d="${d}" fill="${colour}"/>`;
  const cloud = (x, y, size) => at(x, y, bead(-50, 0, 60, 0, 34, C.white) + bead(-15, -22, 25, -22, 34, C.white), ` scale(${size})`);
  // Left edge down from the door, along the front, then the right edge back up.
  const path = "M575 262C580 322 604 350 540 386C440 442 236 474 96 660L-30 832H266L400 660C470 570 590 520 650 460C740 370 612 336 605 262Z";
  const leg = (x, foot, dir, legs) => at(x, 150, part("s-step", 0, line(seg(0, 0, foot, 76), 26, legs) + bead(foot - 2, 86, foot + 12, 86, 18, C.ink), `--dir:${dir}`));
  const walker = (x, y, size, body, legs, skin, hair) => at(x, y, leg(-17, -7, 1, legs) + leg(17, 9, -1, legs) +
    bead(0, 64, 0, 130, 82, body) + dot(0, -14, 36, skin) + `<g transform="translate(0 -14) scale(0.545)">${hair}</g>`, ` scale(${size})`);
  // The cane swings from her hand and comes to rest upright on the path.
  const cane = at(-121, 118, part("s-tap", 0, line("M-3 123V4Q-3 -12 11 -12", 9, "#8A5532")));
  const pair = walker(-66, 0, 1, C.marigold, C.rust, C.skin1, bun(C.silver)) + walker(66, -16, 1.07, C.blue, C.deepblue, C.skin2, crop(C.ink)) +
    cane + line("M-100 66L-120 112", 24, C.amber) + dot(-121, 120, 13, C.skin1) +
    line("M-32 66L-6 122", 24, C.amber) + line("M30 54L4 122", 24, C.deepblue) + dot(-3, 130, 14, C.skin1) + dot(6, 131, 12, C.skin2) +
    line("M103 54L122 120", 24, C.deepblue) + dot(124, 130, 13, C.skin2);
  const friend = (x, y, body, skin, hair) => at(x, y, bead(0, 84, 0, 190, 92, body) + [-1, 1].map((d) => at(d * 34, 78, part("s-wave", 0, bead(0, 0, d * 38, -74, 26, body) + dot(d * 40, -82, 15, skin), `--dir:${d}`))).join("") +
    dot(0, -8, 40, skin) + `<g transform="translate(0 -8) scale(0.6)">${hair}</g>`, " scale(0.36)");
  const home = fill("M520 150H660V300H520Z", C.white) + line("M500 156L590 82L680 156", 26, C.rust) +
    fill("M566 262V206Q566 182 590 182Q614 182 614 206V262Z", C.marigold) + part("s-glow", 0, line(seg(541, 192, 541, 204) + seg(639, 192, 639, 204), 22, C.amber));
  return scene(at(590, 190, part("s-bloom", 0, dot(0, 0, 172, "#FFE9C4"))) + part("s-drift", 0, cloud(190, 110, 1.1)) +
    bead(742, 330, 742, 170, 18, "#8A5532") + at(742, 160, [[0, -26, 58, C.moss], [-36, 12, 38, C.forest], [38, 10, 40, C.leaf]].map(([x, y, size, c], i) => part("s-sway", i, dot(x, y, size, c))).join("")) + home +
    part("s-rise", 2, friend(486, 208, C.deepblue, C.skin3, crop(C.silver)) + friend(690, 206, C.marigold, C.skin2, bun(C.silver))) +
    fill("M-100 720C160 640 330 256 590 256C850 256 1000 520 1700 720V1600H-100Z", C.leaf) + fill(path, "#FFF3DC") +
    at(338, 290, part("s-walk", 0, pair)));
}

// Our Team: a group picture.
function people() {
  const back = [[95, 215], [255, 150], [420, 185], [590, 135], [755, 200]].map(([x, y], i) => part("s-rise", i % 3, person(x, y, 0.72, C.mist, "#B4DBEF", "", null))).join("");
  const front = [
    [175, 300, C.leaf, C.skin2, crop(C.ink)], [505, 262, C.deepblue, C.skin3, bun(C.ink)], [345, 285, C.marigold, C.skin1, crop(C.silver)],
    [675, 295, C.forest, C.skin2, bun(C.silver)],
  ].map(([x, y, body, head, hair], i) => part("s-rise", i + 3, person(x, y, 0.86, body, head, hair, null))).join("");
  return scene(back + front);
}

// Caregivers: a son with his arm around his mother.
function embrace() {
  const halo = [[330, 30, 58], [425, 34, 66], [530, 40, 76]].map(([r, w, gap], i) =>
    part("s-bloom", i + 2, part("s-turn", 0, `<circle r="${r}" stroke="${["#B4DBEF", C.mist, "#D8ECF7"][i]}" stroke-width="${w}" stroke-dasharray="0 ${r1((2 * Math.PI * r) / Math.round((2 * Math.PI * r) / gap))}"/>`, `--turn:${i % 2 ? 36 : -36}deg`))).join("");
  return scene(at(430, 330, halo) +
    part("s-rise", 0, person(345, 150, 1.25, C.blue, C.skin2, crop(C.ink))) +
    part("s-rise", 1, person(530, 262, 1.08, C.marigold, "#D39A66", bun(C.silver), 1)) +
    part("s-rise", 0, `<path d="M330 372Q470 470 615 452" stroke="${C.deepblue}" stroke-width="66"/>`) + part("s-rise", 0, dot(622, 451, 27, C.skin2)));
}

// Stakeholders: separate strands, woven into one cloth.
function weave() {
  const step = 108, cells = [];
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) {
    const x = (i - j) * step * 0.7071, y = (i + j) * step * 0.7071, far = Math.hypot(x * 0.8, y);
    if (x < -245 + 95 * Math.sin(y / 95 + 0.6) || far > 480) continue;
    const down = (i + j) & 1, n = ((down ? j : i) + 9) % 3, l = 27;
    const colour = (down ? [C.leaf, C.forest, C.mint] : [C.blue, C.marigold, C.sky])[n];
    const order = Math.round((x + 330) / 110);
    cells.push(part("s-thread", order, part("s-ripple", order, bead(-l, down ? -l : l, l, down ? l : -l, 66, colour)), `--dir:${down ? 1 : -1}`).replace(/^/, `<g${y < -290 ? ' class="wide-only"' : ""} transform="translate(${r1(x)} ${r1(y)})">`) + "</g>");
  }
  return scene(at(450, 280, cells.join("")));
}

// Stakeholders in the home page guide: partners put their hands together. At that small size the
// woven strands looked like scattered pills.
function together() {
  const arm = (angle, sleeve, skin) => `<g transform="rotate(${angle})">${bead(178, 0, 120, 0, 58, skin)}${bead(560, 0, 232, 0, 100, sleeve)}${bead(112, -13, 112, 13, 62, skin)}` +
    `${line(seg(100, -31, 50, -30) + seg(94, -10, 34, -10) + seg(94, 11, 36, 11) + seg(100, 31, 54, 30), 19, skin)}${bead(126, 30, 92, 62, 20, skin)}</g>`;
  return scene(at(400, 280, dot(0, 0, 215, "#DDF4D1") +
    [[-90, C.marigold, C.skin1], [-18, C.blue, C.skin3], [54, C.leaf, C.skin2], [126, C.deepblue, C.skin1], [198, C.forest, C.skin3]].map((a) => arm(...a)).join("")));
}

// Pillars: three columns, each carrying its own symbol: a flower for mental health, a rocking
// chair for elder care and a care bag for caregivers.
function pillars() {
  const column = (x, colour, i) => part("s-rise", i, line(range(6, (k) => seg(x - 24, 336 + k * 88, x + 24, 336 + k * 88)).join(""), 96, colour));
  const flower = bead(0, 112, 0, 0, 12, C.forest) + bead(-14, 76, -46, 50, 30, C.moss) + bead(14, 56, 46, 30, 30, C.moss) + at(0, -24, part("s-turn", 0, ring(9, 26, 44, 28, C.leaf), "--turn:-120deg") + dot(0, 0, 21, C.white));
  // The chair rocks around the centre of its rockers' curve, so they stay on the beam.
  const chair = joint(0, -34, "s-rock", 0, line("M-74 92Q0 128 78 88M-40 104L-34 44M40 104L34 44M-38 40L-58 -62M-46 6L30 6L34 44", 13, C.rust) + bead(-34, 40, 40, 40, 26, C.marigold) + bead(-34, 18, -48, -48, 26, C.marigold));
  const bag = line("M-26 -12V-28Q-26 -42 -12 -42H12Q26 -42 26 -28V-12", 13, C.deepblue) + `<path d="M-62 0H62V96H-62Z" fill="${C.blue}" stroke="${C.blue}" stroke-width="28"/>` + joint(0, 48, "s-beat", 0, line("M0 22V74M-26 48H26", 20, C.white));
  const symbol = (x, i, inner) => at(x, 120, part("s-bloom", i, inner));
  return scene(symbol(210, 3, flower) + symbol(430, 4, chair) + symbol(650, 5, bag) +
    column(210, C.leaf, 0) + column(430, C.marigold, 1) + column(650, C.blue, 2) + part("s-rise", 2, bead(150, 258, 710, 258, 54, C.ink)));
}

// Elder Care: two friends on a bench under a tree, close to home.
function bench() {
  const crown = [[470, 118, 118], [600, 66, 142], [728, 122, 112]], leaves = [];
  for (let v = -9; v <= 9; v++) for (let u = -6; u <= 6; u++) {
    const x = 600 + u * 76 - v * 34 + (v % 2) * 30, y = 90 + u * 62 + v * 40;
    const colour = [C.marigold, C.amber, null, C.marigold, null][(u * 2 + v * 3 + 50) % 5]; // gaps let the crown show through
    if (colour && crown.some(([cx, cy, r]) => Math.hypot(x - cx, y - cy) < r)) leaves.push([x, y, colour]);
  }
  const canopy = crown.map(([x, y, r]) => dot(x, y, r, "#E58A24")).join("") + leaves.map(([x, y, c], i) => at(x, y, part("s-rustle", i % 6, bead(-13, -14, 13, 14, 44, c), `--dir:${i % 2 ? 1 : -1}`))).join("");
  const fallen = [[668, 538, C.amber, 62], [742, 526, C.marigold, -70]].map(([x, y, c, tilt], i) => at(x, y, part("s-fall", i, `<g transform="rotate(${tilt})">${bead(-7, -8, 7, 8, 22, c)}</g>`, `--dir:${i % 2 ? 1 : -1}`))).join("");
  const seated = (x, body, skin, hair, i) => at(x, 296, bead(0, 108, 0, 170, 116, body) + joint(0, 44, "s-nod", i, dot(0, 0, 41, skin) + `<g transform="scale(0.62)">${hair}</g>`, `--dir:${i ? -1 : 1}`));
  const legs = (x, colour) => line(seg(x - 27, 462, x - 27, 528) + seg(x + 27, 462, x + 27, 528), 42, colour) + line(seg(x - 32, 548, x - 24, 548) + seg(x + 24, 548, x + 32, 548), 24, C.ink);
  const house = `<path d="M52 352H212V520H52Z" fill="${C.white}"/><path d="M112 520V438Q112 420 132 420Q152 420 152 438V520Z" fill="${C.blue}"/>` + line("M36 352L132 268L228 352", 30, C.rust) + dot(132, 352, 15, C.sky);
  return scene(house + ground(512, "#FFE1B8") +
    line("M600 540V180M600 330L520 220M600 290L690 200", 44, "#8A5532") + part("s-bloom", 1, at(600, 200, `<g transform="translate(-600 -200)">${canopy}</g>`)) +
    line(seg(262, 384, 528, 384) + seg(262, 424, 528, 424), 22, C.deepblue) +
    part("s-rise", 0, seated(335, C.blue, C.skin2, crop(C.silver), 0) + seated(460, C.leaf, C.skin1, bun(C.silver), 1) +
      line("M362 400Q378 446 400 444", 32, C.deepblue) + line("M432 400Q418 446 400 444", 32, C.moss) + dot(399, 446, 17, C.skin2)) +
    line(seg(272, 470, 272, 540) + seg(518, 470, 518, 540), 18, C.deepblue) + bead(258, 468, 532, 468, 26, C.deepblue) +
    legs(335, C.ink) + legs(460, C.forest) + line("M236 548V402Q236 380 256 380", 11, "#8A5532") + fallen);
}

// Mental Health: shoots coming up and opening.
function growth() {
  const plant = (x, h, lean, leaves, colours, head, i) => {
    const px = (t) => lean * t * t, py = (t) => -h * t;
    const stem = `<path d="M0 0Q0 ${-h / 2} ${lean} ${-h}" stroke="${C.forest}" stroke-width="10"/>`;
    const pairs = range(leaves, (k) => {
      const t = 0.2 + (0.62 * k) / (leaves - 1), s = 1 - t * 0.45, side = (d) => at(px(t), py(t), part("s-flap", k, bead(d * 34, -26, d * 88, -68, 50, colours[(k + (d > 0)) % colours.length]), `--dir:${d}`), ` scale(${r1(s * 10) / 10})`);
      return part("s-bloom", i + k, side(-1) + side(1));
    }).join("");
    return at(x, 600, stem + pairs + at(lean, -h, part("s-bloom", i + leaves, head)));
  };
  const flower = (a, b) => part("s-turn", 0, ring(9, 26, 44, 26, a), "--turn:-120deg") + dot(0, 0, 20, b), bud = (a) => bead(0, -30, 0, 0, 44, a);
  return scene(at(450, 300, part("s-bloom", 4, part("s-turn", 0, ring(26, 330, 385, 42, "#DDF4D1"), "--turn:-28deg") + part("s-turn", 0, ring(26, 445, 505, 54, "#E3F6D9", { from: 7 }), "--turn:28deg"))) +
    plant(250, 330, -40, 3, [C.mint, C.leaf], bud(C.marigold), 1) + plant(660, 390, 36, 4, [C.leaf, C.mint], flower(C.sky, C.deepblue), 1) + plant(445, 500, 10, 5, [C.moss, C.leaf], flower(C.marigold, C.white), 0));
}

// Directories: a signpost. The boards are real links to the sections of the page.
function signpost() {
  const board = (y, dir, w, colour, ink, text, href, i) => {
    const x = 430 + dir * 34, a = x - w / 2, b = x + w / 2, tip = dir > 0 ? b : a;
    return part("s-swing", i, `<a class="scene-link" href="${href}">${bead(a, y, b, y, 84, colour)}<path d="M${tip - dir * 4} ${y - 17}l${dir * 17} 17l${-dir * 17} 17" stroke="${ink}" stroke-width="8"/><text x="${x - dir * 18}" y="${y + 14}" fill="${ink}">${text}</text></a>`, `--dir:${dir}`);
  };
  return scene(at(430, 290, part("s-bloom", 1, part("s-turn", 0, ring(28, 370, 425, 44, "#DDF4D1"), "--turn:-26deg") + part("s-turn", 0, ring(28, 490, 550, 58, "#E3F6D9", { from: 6 }), "--turn:26deg"))) +
    bead(430, 40, 430, 900, 34, C.ink) +
    board(112, 1, 300, C.marigold, "#072C3D", "Emergency", "#emergency", 0) + board(218, -1, 330, C.leaf, "#072C3D", "Mental health", "#mental-health", 1) +
    board(324, 1, 270, C.deepblue, C.white, "Elder care", "#elder-care", 2) + board(430, -1, 290, C.white, "#072C3D", "Caregivers", "#caregivers", 3),
    'role="group" aria-label="Jump to a section"');
}

// Get Involved: hands going up.
function hands() {
  const hand = (x, y, tilt, s, sleeve, palm, i, extra = "") => part("s-rise", i, at(x, y,
    bead(0, 90, 0, 700, 70, palm) + bead(0, 210, 0, 900, 104, sleeve) + joint(0, 80, "s-palm", i, bead(-14, 24, 14, 24, 82, palm) +
    line(seg(-40, 0, -52, -74) + seg(-14, -10, -18, -104) + seg(14, -10, 18, -100) + seg(40, 0, 50, -66), 25, palm) + bead(44, 46, 88, 4, 27, palm) + extra, `--dir:${i % 2 ? -1 : 1}`), ` rotate(${tilt}) scale(${s})`));
  const heart = joint(0, 25, "s-beat", 0, `<path d="M0 46C-34 22 -26 2 -12 4Q-3 5 0 14Q3 5 12 4C26 2 34 22 0 46Z" fill="${C.white}" stroke="${C.white}" stroke-width="6"/>`);
  return scene(at(440, 420, part("s-bloom", 5, part("s-turn", 0, ring(34, 400, 455, 42, "#FFE6C4"), "--turn:-32deg"))) +
    hand(150, 300, -14, 0.82, C.leaf, C.skin1, 3) + hand(745, 285, 13, 0.82, C.blue, C.skin3, 4) +
    hand(300, 215, -6, 0.95, C.deepblue, C.skin3, 1) + hand(600, 200, 7, 0.95, C.forest, C.skin2, 2) + hand(450, 160, 0, 1.08, C.marigold, C.skin1, 0, heart));
}

module.exports = { sunrise, van, hill, people, embrace, weave, together, pillars, bench, growth, signpost, hands };
