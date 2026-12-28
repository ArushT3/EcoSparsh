# ECO Sparsh website

Website for ECO Sparsh, an elder care initiative of Rotary Bangalore Oasis (Bengaluru, India). It is a static site with no framework, hosted on GitHub Pages. This file is the handover for whoever works on it next.

**Everything here is about the website, except the last section.** The owner also has a PowerPoint presentation, which is a separate project. See "Separate from the website: the PowerPoint presentation" at the end.

- **Live site:** https://arusht3.github.io/EcoSparsh/
- **Status:** the redesign (new pages, colours, menu, animations) was approved by the owner and published on 14 December 2026. What is left is under "Open questions for the owner" at the end.
- **This repo is public, and the whole folder is served on the live site, including this file.** Do not put private details in any file here.

## Rules from the owner

- **Never push, merge or open a PR without explicit permission.** A push to `main` deploys the live site through `.github/workflows/static.yml`.
- The name is always **ECO Sparsh** (capital ECO, with a space). Never "EcoSparsh".
- The elder care centre is always **Sunanda**. The older names "Sunandi" and "Sunidhi" refer to the same place and must not appear. Source decks still use the old names, so convert them when copying text.
- On `stakeholders`, the founding club is listed as "Rotary Club of Bangalore Oasis". Elsewhere it is "Rotary Bangalore Oasis".
- The home hero should show that ECO stands for Empathy, Compassion, Outreach. The slightly larger first letters, lined up down the strands, do this. Separate initials in white circles were rejected as too obvious.
- There is no "Our Approach" section on the home page. It was removed on purpose.
- The owner will supply the main photos. Do not put photos in prominent places such as the home hero or page headers.
- Test in the Claude app's built-in browser. Do not launch the owner's installed Chrome from a script, as it coincided with a macOS privacy pop-up.

## Editing

The HTML files in the repo root and `css/style.css` are **generated**. Do not edit them by hand, because the next build overwrites them. GitHub Pages serves the committed files and runs no build, so commit the source and the built files together.

```bash
npm install        # first time only
npm run build      # src/ -> *.html and css/style.css
npm run check      # old names, broken links, missing images, duplicate ids
python3 -m http.server 4173   # preview at http://localhost:4173 (http, not https)
```

| Change | File |
|---|---|
| Page text | `src/pages/<page>.html` |
| Menu | `src/partials/header.html` |
| Footer | `src/partials/footer.html` |
| `<head>`, page shell, transition markup | `src/partials/layout.html` |
| People: names, roles, bios, photos | `src/data/team.json` |
| Styles (Tailwind 3.4, `@apply`) | `src/css/style.css` |
| Colours, fonts, breakpoints | `tailwind.config.js` |
| Menu behaviour, transitions, chart animation | `js/main.js` (not generated, edit directly) |
| Page header pictures (`{{scene:name}}`) | `scripts/scenes.js` |
| Page builder and macros such as `{{strand:blue}}`, `{{person:id}}` | `scripts/build.js` (documented at the top) |

Each page starts with a `---` block holding `title`, `description`, `nav` (the menu item to highlight) and `accent` (`marigold`, `blue` or `leaf`). To add a page, create it in `src/pages/` and link it in the header and footer.

Tailwind is pinned to version 3 because the owner's Mac has Node 16. Version 4 needs Node 20.

## Pages

- `index`, `mission`, `projects`, `events` ("On the Horizon"), `directories`, `get-involved`
- `pillars` (overview), `elder-care`, `caregivers`, `mental-health`
- `organisation` ("Our Team": core team, bios), `stakeholders`

The Pillars dropdown holds the three pillar pages and the overview. Our Team and Stakeholders have their own dropdown, "Who We Are", because the owner does not want them under Pillars. The owner also tried the three pillars as an always-visible row under the menu and rejected it ("ugly"), so keep them in the dropdown. Mental Health comes first wherever the pillars are listed. The executive committee chart was removed at the owner's request, so do not bring it back.

## Design

**Audience:** seniors, family caregivers, and Rotary, CSR and NGO partners. Keep text large (18px base), contrast high, click targets big and language plain.

**Motif:** the logo mark is three strands of touching beads, and "sparsh" means touch. The beads appear in the home hero, page headers, list bullets, the current-page marker and the charts. Use this motif instead of adding new decoration.

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0A3A4F` | headings, dark sections |
| `marigold` | `#F09A36` | Elder Care pillar, main buttons |
| `blue` | `#2F8FC4` | Caregivers pillar |
| `leaf` | `#7ED957` | Mental Health pillar |
| `*-tint` / `*-dark` | see config | section backgrounds / text on pale backgrounds |

- White text does not have enough contrast on marigold or leaf. Use ink.
- Headings use Anek Latin. Body uses Atkinson Hyperlegible, designed for low-vision readers. Digits come from Anek Latin because Atkinson's slashed zero looked odd in "2050". Fonts are self-hosted in `fonts/`.
- **Home page colours:** deep teal (`ink`) leads in the hero. The sections below run cream, white, pale blue, cream. The closing call to action must not be teal or blue, because the footer already ends in a teal bar and the owner did not want blue on both sides of it. Marigold, blue and leaf are accents only. The owner rejected two earlier versions: a white hero ("barren"), and a light blue hero with many pastel strands, a solid marigold band and a light blue footer ("weird").
- **Page headers:** the owner found the old headers, a single cropped strand on a pale tint, "barren". Each page now has its own picture about its subject, drawn only with beads: a sunrise (events), the care van passing seniors at an activity (projects), a senior and a caregiver walking hand in hand up a path to a lit house where friends wave (mission), people (Our Team), a son with his arm around his mother (caregivers), a weave (stakeholders), three columns, each carrying its own symbol: flower, rocking chair, care bag (pillars), two friends on a bench under a tree (elder care), shoots (mental health), raised hands (get involved), and a signpost whose boards link to the sections below (directories). Events and projects are on teal, the rest on tints. Directories and mental health must stay light, because a teal section follows them. Each picture should say at a glance what its page is about: a rangoli (projects), a garland (elder care) and two small people, a roof or a heart on top of the pillars were rejected, as were a house and a hand as symbols there. So were two strands touching and a flag on a hill (mission), two separate rings of rays around the sun (events) and tying the pictures to scrolling.
- **Footer:** white with a teal bar underneath. The logo image has a white background, so only place it on white. The owner also rejected it in a white box on a dark footer.
- The full menu shows from 1280px. Below that it becomes a Menu button. The owner does not want the menu text made smaller. To make room, the header may run wider than the page. The logo and menu sit together in the middle with a short gap, because the owner did not want blank space between them. If another item is ever needed, group Projects & Activities with On the Horizon (the owner's suggestion).
- **Colour order:** (1) page and section titles in `ink`; (2) intro text (`.lede`) in `ink`; (3) sub-headings in the page's accent, and key numbers in orange `#C76A00` or `blue-dark`; (4) body text in `ink-soft`. Solid marigold is for the main action only, and underlined blue always means a link. Each page sets its accent with `accent:` in its `---` block, which becomes `accent-*` on `<body>`. `#C76A00` only has enough contrast for large text.
- **Motion:** the old page clears, three thick, solid stripes slash down across the middle of the empty screen, and only then does the new page appear, one piece after another (title, intro, picture, first section), while the menu stays still on top and its three dots glide to the new page (modelled on innov8tigers.in, at the owner's request). Keep it quick, with the title readable about half a second after the click: the owner found 1.7 seconds too long, and an earlier sweep that covered the screen felt slow. Stripes made of beads, and slim ones, were rejected. All pages are fetched in the background once one has loaded. Also: hero strands slide together, charts fill once. On scroll, text rises into place, photos open out and row lines draw in. Numbers marked `data-count` count up to the figure in the HTML. Buttons, directory cards and strands respond to hover. All of it is off for `prefers-reduced-motion`.
- **Content must never depend on an animation finishing to be visible.** Text waiting to be revealed (`.reveal`) sits at 45% opacity, not 0, because fast scrolling showed a blank page when it was fully hidden. On a page change the pieces do start hidden, so a timer in `layout.html` shows them after two seconds whatever happens.

**Adding the hero photo:** in `src/pages/index.html`, replace the `{{heroart}}` line as described in the comment above it, then build.

## Content sources and decisions

Main source: the deck "ECO Sparsh_Profile_Rev 13" (owner's Desktop, not in this repo), plus notes from the owner in December 2026. Where they differ, the owner's notes win.

- **12% of Indians are seniors today, 20% by 2050:** the owner asked for these figures. UNFPA's India Ageing Report supports 2050 (20.8%). Published figures for today are nearer 11%, so UNFPA is cited only for 2050.
- **North Bengaluru figures (45,000+, 35%, 68%)** and the 2,000+ trips and 1,200+ visits come from the Rashmi Sarathi proposal. The trips and visits are targets, not results, so keep the word "target".
- **Left out on purpose:** individual donors and amounts, the sums requested for the new proposals, internal action items, and close-up photos of care home residents. Do not add these without asking.
- The van photos in the deck are stock images of a US vehicle. Do not use them.
- Check photos for banners with the old names before using them. A wide shot of the community camp was left out for this reason.
- `images/EcoSparshLogo.jpeg` is the old logo and is not used. The site uses `images/eco-sparsh-logo.png`.
- Roles follow the Rev 13 executive committee table. The deck spells some names several ways. The site uses Usha Narayanan, Dinesh Shriyan, Bhavani Ananth and Dhanalakshmi.

## Open questions for the owner

1. The L&T Raintree event is listed as "27 November" on `events`. The owner says it did not take place. Still to confirm: is it postponed (remove the date) or cancelled (remove the listing)?
2. Confirm the spelling "Sunanda". The centre's own signboard in the deck reads "Sunandi".
3. Confirm that the Senior Circle coordinators named on `elder-care` are happy to be listed.
4. Contact details are still needed for Sunanda, Raksha Hospital and Maarga MindCare on `directories`, plus the resources listed there as "Coming to this page".
5. Photos are missing for Ramana Annavarapu, N.N. Harish Uthaiah and Ruhina Saif (initials are shown). To add one, save a square JPG in `images/team/` and set `photo` in `team.json`.

---

## Separate from the website: the PowerPoint presentation

**The presentation is not part of this website.** It is not in this repo, the site does not use or link to it, and `npm run build` does not touch it. Changing one does not change the other. The website's design, build and menu rules above do not apply to the deck, and the deck's rules below do not apply to the website. If a request says "the presentation", "the deck" or "slides", work on the PowerPoint file and leave this repo alone.

- **Current file:** `ECO Sparsh_Profile_Rev 16.pptx` on the owner's Desktop (74 slides, 14 December 2026). It is a redesign of the Rev 13 PDF. Revs 14 and 15 are older drafts.
- **Never add the deck to this repo.** The repo is public, and the deck contains donor names, amounts and funding requests.
- **Edit the `.pptx` directly.** The scripts that first generated it were temporary and were not kept. Save changes as a new revision number so the owner can compare, and do not overwrite their copy.
- **It must stay editable in PowerPoint:** real text boxes, tables and charts, never slides flattened into pictures.

**Rules from the owner for the deck**

- Nothing decorative behind the content: no beads, dots, coloured circles or tinted boxes. The owner removed them because they clashed with the text ("this is a presentation"). This is the opposite of the website, where the bead motif is wanted.
- The coloured strands appear on the cover only. Section title slides are plain dark teal.
- The names are the same in both: always **ECO Sparsh** and **Sunanda**.

**Look:** white slides, Trebuchet MS headings, Arial body, headings and icons in one blue, key numbers in orange. The colours are stored in the file's theme.

**Do not judge the deck in macOS Preview or Quick Look.** They draw leftovers from earlier slides on later ones and swap pictures. A plain test deck did the same, so the fault is in macOS, not the file. Check it in Keynote or PowerPoint. To share it, export a PDF from Keynote. Rendering one slide at a time with `qlmanage` hides the bug, and Quick Look does not draw the two charts on slide 15.
