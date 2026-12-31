# ECO Sparsh website

Website for ECO Sparsh, an elder care initiative of Rotary Bangalore Oasis (Bengaluru, India). It is a static site with no framework, hosted on GitHub Pages. This file is the handover for whoever works on it next, whether a person or an AI agent. Read it all before changing anything, and update it when the owner makes a new decision.

**Everything here is about the website, except the last section.** The owner also has a PowerPoint presentation, which is a separate project. See "Separate from the website: the PowerPoint presentation" at the end.

- **Live site:** https://arusht3.github.io/EcoSparsh/
- **Status:** the redesign (new pages, colours, menu, animations) was published on 14 December 2026. The page header pictures, the current page change and the gliding menu dots followed on 28 December 2026. The home page guide, the moving pictures and the full ® in the logo followed on 29 December 2026. On 31 December 2026 photos replaced most of the page header pictures, the hero words were laid straight, and each pillar page gained its own projects. What is left is under "Open questions for the owner" at the end.
- **This repo is public, and the whole folder is served on the live site, including this file.** Do not put private details in any file here.

## What the project is

ECO stands for Empathy, Compassion, Outreach, and "sparsh" means touch. ECO Sparsh helps seniors live with dignity and independence, and supports the people who look after them. It works mainly in the villages around Rajankunte and across North Bengaluru.

- **Three pillars:** Mental Health & Wellbeing, Elder Care, and Caregivers.
- **Main work:** Rashmi Sarathi (a senior care van, starting with the residents of Sunanda), Senior Circles (neighbours who meet regularly), Caregivers' Circles (peer support), and health and cancer awareness.
- **What the website is for:** to show why elder care matters, to get people to the right help quickly (`directories` lists helplines and services), and to bring in donors, volunteers and partners.
- **Who uses it:** many visitors are older, or are stressed family members, and do not know how menus work. If a choice makes the site cleverer but harder to follow, do not make it.

## The owner's taste

These are the patterns behind the decisions in this file. Use them to judge anything the file does not cover.

- **Full, but calm.** "Barren" is the most common complaint, and it means empty areas, a lone shape on a pale background, or gaps between things that belong together. The cure is to resize and rearrange what is there so it fills the space, not to add decoration, boxes or extra text.
- **Neat edges.** Things side by side should start and end level, and a picture should sit in the middle of its frame. Small faults get noticed: a clipped ®, a cane touching nothing, a tree floating above the ground.
- **White, deep teal and pale tints, with bright accents.** No tan or beige behind statistics, no white boxes on a coloured background, no large solid bands of orange, and no blue next to more blue.
- **Pictures must say what the page is about at a glance**, using people and real objects. Abstract patterns and vague symbols get "what even is that". People should look right: natural skin tones, two arms, family members who look related.
- **Movement should be real and brief.** Move what would move in life, by a small amount, then stop. Swaying trunks, nodding heads, waving arms and wobbling signs were all removed.
- **Fast and flowing.** One thing should lead to the next, both when changing page and when reading down a page. Waiting is worse than a plainer animation.
- **Clear, but not heavy-handed.** The point should be easy to get without being spelled out with badges or labels ("a bit too obvious").
- **The reference for polish is innov8tigers.in**, for its page changes and gliding menu dots. Use its feel with ECO Sparsh colours.

**How the owner gives feedback:** in short messages, often several requests in one, and about how it looks rather than how it is built. Do every item. "A bit" means a small step. When something is called weird, find out which part changed or stands out and fix only that, leaving the parts they liked alone. When they ask for something back "how it was before", restore it exactly. If a wording could mean two things, do the likelier one and say how you read it. Reply in plain language, without code terms.

## Rules from the owner

- **Never push, merge or open a PR without explicit permission.** A push to `main` deploys the live site through `.github/workflows/static.yml`.
- The name is always **ECO Sparsh** (capital ECO, with a space). Never "EcoSparsh".
- **Sunanda and Sunandi are both used** (owner, 31 December 2026, replacing an earlier rule that only allowed "Sunanda"). Existing text keeps "Sunanda". "Sunandi" is listed as its own healthcare partner on `directories` and `stakeholders`, with its website, https://sunandieldercare.com/. Do not turn one into the other. "Sunidhi" must not appear.
- Write **Rotary Community Corps (RCC)** in full, with the short form in brackets, wherever RCC is mentioned.
- On `stakeholders`, the founding club is listed as "Rotary Club of Bangalore Oasis". Elsewhere it is "Rotary Bangalore Oasis".
- The home hero should show that ECO stands for Empathy, Compassion, Outreach. Each word sits in its own thick strand, running straight across and level with the text beside it. The larger first letters line up down the strands and do this. **Keep the original colours:** marigold, blue (`#2479AB`) and leaf strands, with each whole word in one colour (ink, white, ink). On 31 December 2026 the owner tried initials in one colour with the rest in different colours, disliked every version (dark letters, pale strands, deep strands, white strands, and bright words on thin lines of beads) and asked for the original colours back, so do not try it again. Also rejected: tilted strands, faint extra strands above and below, and separate initials in white circles (too obvious).
- There is no "Our Approach" section on the home page. It was removed on purpose.
- **Page headers use real photos** (owner, 31 December 2026), because drawn pictures could confuse older visitors. This replaces an earlier rule against photos there. The exceptions are `directories`, which keeps its signpost, `pillars`, which has no suitable photo yet, and `mission` and `mental-health`, which went back to their drawings because their photos were blurry or looked out of place. The home hero keeps its strands.
- **No blurry photos.** The owner notices at once. A photo needs at least as many real pixels as the space it fills, and ideally twice as many. If nothing sharp and relevant exists, use the drawing.
- The stock-style photos in the owner's decks may be used, as long as no watermark or other company's logo shows. The photo of a carer reading to a woman has "India Home Health Care" on the uniform, so do not use it.
- Photos of Sunanda and Sunandi residents may be used further down a page, but never in a header or on the home page.
- The owner judges by looking. Show the result in the browser, change one thing at a time when asked for "a bit" more or less, and offer options when an idea has been rejected twice.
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
| `<head>`, page shell, stripe markup, arrival timer | `src/partials/layout.html` |
| People: names, roles, bios, photos | `src/data/team.json` |
| Styles (Tailwind 3.4, `@apply`) | `src/css/style.css` |
| Colours, fonts, breakpoints | `tailwind.config.js` |
| Menu behaviour, menu dots, page change, loading ahead, chart animation | `js/main.js` (not generated, edit directly) |
| Page header photos (`{{photo:name}}`, small on the home page with `{{phototile:name}}`) | `src/data/photos.json` and `images/headers/` |
| Drawn header pictures (`{{scene:name}}`, small with `{{thumb:name}}`) | `scripts/scenes.js` |
| Page builder and macros such as `{{strand:blue}}`, `{{person:id}}` | `scripts/build.js` (documented at the top) |

Each page starts with a `---` block holding `title`, `description`, `nav` (the menu item to highlight) and `accent` (`marigold`, `blue` or `leaf`). To add a page, create it in `src/pages/` and link it in the header, the footer and the guide on the home page.

Tailwind is pinned to version 3 because the owner's Mac has Node 16. Version 4 needs Node 20.

**Before you say it is done:** run `npm run build` and `npm run check`, then look at the page at about 390, 800, 1024 and 1440px wide.

**Testing animations in the built-in browser:** when its pane is hidden it draws only a few frames a second, so timings come out far too slow. Count frames with `requestAnimationFrame` first, and only trust timings near 60 a second. A screenshot taken straight after a page opens often catches the animation halfway, so wait two or three seconds. To check one moment, pause `document.getAnimations()` and set `currentTime`.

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
- **The home page is also the guide to the site.** Many visitors will not use the menu, so the owner wants every page reachable from here. The sections tell a story, in the order the owner asked for: the statistics first, so visitors see the issue (India, then North Bengaluru), then what it does to people (mental health and caregivers), then our answer ("Care that reaches the whole family"), then where to go, then join in. Keep the statistics directly after the hero, and do not add extra lines or buttons to them. The chart of 100 circles is a square beside the text (under it on phones), and both sides end at about the same level, with 12% and 20% close under the paragraph. If the text gets longer or shorter, change the column widths (`grid-cols` in `index.html`) so the chart still matches. The owner found an earlier version of this too empty, but liked it better than circles running 20 to a row across the page. They also rejected a tan background with a white box inside it. "What are you looking for?" (`#guide`) is the "where to go" step, and a link in the hero jumps to it: four big picture links worded as needs (a helpline, care for a senior, help for a caregiver, mental health support), then six smaller ones named as in the menu. The two sections before it link to the pages they describe, and the closing section links to each part of `get-involved`. A new page must be added here as well as in the menu and footer. The pictures are the page headers made small (`{{phototile:name}}` for photos, `{{thumb:name}}` for drawings), so visitors recognise the page they land on. If a header changes, change its tile too. If Stakeholders ever goes back to a drawing, use `{{thumb:together}}` for its tile, because the woven strands looked like scattered pills at that size.
- **Home page colours:** deep teal (`ink`) leads in the hero. The sections below run white (statistics), pale blue, pale green, white (guide), cream. The closing call to action must not be teal or blue, because the footer already ends in a teal bar and the owner did not want blue on both sides of it. Marigold, blue and leaf are accents only. The owner rejected two earlier versions: a white hero ("barren"), and a light blue hero with many pastel strands, a solid marigold band and a light blue footer ("weird").
- **Pillar pages:** each one ends with its own "projects and activities" list beside a photo, linking to the matching part of `projects`, for visitors who only look at the pillars. `projects` itself stays complete. When a project is added there, add it to its pillar too.
- **Page headers, drawn version:** now live on `directories`, `pillars`, `mission` and `mental-health`, and kept for the rest in case the owner wants them back. The owner found the old headers, a single cropped strand on a pale tint, "barren". Each page now has its own picture about its subject, drawn only with beads: a sunrise (events), the care van passing seniors at an activity (projects), a senior and a caregiver walking hand in hand up a path to a lit house where friends wave (mission), people (Our Team), a son with his arm around his mother (caregivers), a weave (stakeholders), three columns, each carrying its own symbol: flower, rocking chair, care bag (pillars), two friends on a bench under an orange tree, with no green leaves (elder care), shoots (mental health), raised hands (get involved), and a signpost whose boards link to the sections below (directories). Events and projects are on teal, the rest on tints. Directories and mental health must stay light, because a teal section follows them. Each picture should say at a glance what its page is about: a rangoli (projects), a garland (elder care) and two small people, a roof or a heart on top of the pillars were rejected, as were a house and a hand as symbols there. So were two strands touching and a flag on a hill (mission), two separate rings of rays or thick blocky rays around the sun (events, now beams that fade into the sky) and tying the pictures to scrolling.
- **Menu dots:** three beads just under the current page's name. On Get Involved they sit clear below the button, because half hidden behind it, with the orange bead lost against the orange, they looked weird to the owner.
- **Footer:** white with a teal bar underneath. The logo image has a white background, so only place it on white. The owner also rejected it in a white box on a dark footer.
- The full menu shows from 1280px. Below that it becomes a Menu button. The owner does not want the menu text made smaller. To make room, the header may run wider than the page. The logo and menu sit together in the middle with a short gap, because the owner did not want blank space between them. If another item is ever needed, group Projects & Activities with On the Horizon (the owner's suggestion).
- **Colour order:** (1) page and section titles in `ink`; (2) intro text (`.lede`) in `ink`; (3) sub-headings in the page's accent, and key numbers in orange `#C76A00` or `blue-dark`; (4) body text in `ink-soft`. Solid marigold is for the main action only, and underlined blue always means a link. Each page sets its accent with `accent:` in its `---` block, which becomes `accent-*` on `<body>`. `#C76A00` only has enough contrast for large text.
- **Motion:** see "Page change" below for moving between pages. On the home page the hero strands slide together, and charts fill once. On scroll, text rises into place, photos open out and row lines draw in. Numbers marked `data-count` count up to the figure in the HTML. Buttons, directory cards and strands respond to hover. All of it is off for `prefers-reduced-motion`.
- **Content must never depend on an animation finishing to be visible.** Text waiting to be revealed (`.reveal`) sits at 45% opacity, not 0, because fast scrolling showed a blank page when it was fully hidden. On a page change the pieces do start hidden, so a timer in `layout.html` shows them after two seconds whatever happens.

### Page change

Modelled on innov8tigers.in at the owner's request, and tuned with them step by step, so do not restyle it unasked. The order matters: the old page clears, three thick solid stripes slash down across the middle of the empty screen, and only then does the new page appear, piece by piece (title, intro, picture, first section).

1. On a click, `js/main.js` adds `is-leaving` to `<html>` (page fades, `slash-in` runs), starts the menu dots gliding, saves both facts in `sessionStorage`, and follows the link after 230ms.
2. On the new page, the script in the `<head>` (`layout.html`) finds the note and adds `is-arriving`. `slash-out` runs, then `enter` and `appear` bring the content in. After two seconds `arrived` switches these off, so nothing can stay hidden.
3. The dots (`.nav-dots`, desktop only) carry on from the same point in their 500ms glide.

- The 230ms in `main.js` matches the length of `slash-in` in `style.css`. Change them together.
- Thickness and spacing are `--t` and `--gap` on `.wipe`. The stripes run underneath the menu so the dots stay visible.
- **Keep it quick.** The title should be readable about half a second after the click, and everything in place by about one second. The owner found 1.7 seconds too long. The pages are only a few KB each and are all loaded ahead in the background, so any wait comes from the animation.
- Rejected: a sweep that covers the whole screen, stripes made of beads, slim stripes, and stripes over the old page while it is still showing.

### Page header photos

- `images/headers/` holds the edited photo (1400px wide) and a small copy for phones and the home page. `images/originals/` holds the untouched photo under the same name, because the owner may want to go back to it.
- To go back to a drawing, change `{{photo:...}}` to its `{{scene:...}}` on the page, and `{{phototile:...}}` to `{{thumb:...}}` on the home page: projects `van`, elder-care `bench`, caregivers `embrace`, events `sunrise`, team `people`, stakeholders `weave`, get-involved `hands`.
- Photos show whole at every width, so nobody at the edge of a group is cut off. Most are 3:2.
- Edits were limited to cropping, light, sharpness and undoing the sideways stretch some pictures had in the deck. Do not alter people. On `team` the poster's heading read "EcoSparsh", so those few letters were repainted as "ECO Sparsh". The original still shows the old name. In `images/projects/carer-and-senior.jpg` the two people came as a cut-out, so the pale blue background was added.
- Sources: the Rev 13 deck, with better copies of the same photos from Rev 12, sharp stock photos from "EcoSparsh PPT" (the held hands on `caregivers`, and the project photos on `caregivers` and `mental-health`), and a group photo the owner supplied from a Reimagine Ageing event (`get-involved`). The owner says everyone in it is happy to be shown.

### Page header pictures (drawn)

They are functions in `scripts/scenes.js`, drawn on an 800 x 560 canvas and allowed to spill past it. Run ground, hills and paths well beyond the bottom edge, because some widths show more of it. Use the skin tones and silver hair in `C`: blue or green faces looked odd, white hair vanishes on pale tints, and grey hair vanishes against the van window. A mother and son need similar skin tones, and people need two visible arms. Everything must stand on something, in every frame and at every width: the owner noticed a cane tip over the sky and a tree trunk stopping short of the hill. Run trunks and walls down behind the hill, and keep feet and canes inside the path.

**The pictures move** (the owner asked for this on 29 December 2026). Once a picture is up, it comes to life for a moment: the sun opens out, a cloud drifts and the leaves stir (mission, where the people stay still), the van rolls in with turning wheels (projects), the sun's rays turn (events), heads tilt (caregivers), the strands slide together (stakeholders, without the pulse they once had: the owner asked for that "heartbeat" to go), the chair rocks (pillars), leaves rustle and fall (elder care), flowers turn (mental health), the boards slide into place (directories) and hands wave (get involved).

- **Only move what would really move.** Trunks, stems, posts and forearms stay still. The owner disliked a tree swaying from its base ("looks weird, maybe just the leaves"), then found the leaves moving too much, so keep them to a light breeze: a pixel or two, or a few degrees.
- Removed at the owner's request, so do not bring them back: heads nodding on Our Team, the seniors' arms swaying on projects, the pair walking and the friends waving on mission, and the signs wobbling on directories.
- Each picture plays once and is at rest within five seconds, so it does not distract from reading. Do not loop them.
- The movements are the `s-` classes in `src/css/style.css`, explained at the top of `scripts/scenes.js`. The picture must look right with all of them off, because that is what `prefers-reduced-motion` shows.

**Adding the hero photo:** in `src/pages/index.html`, replace the `{{heroart}}` line as described in the comment above it, then build.

## Content sources and decisions

Main source: the deck "ECO Sparsh_Profile_Rev 13" (owner's Desktop, not in this repo), plus notes from the owner in December 2026. Where they differ, the owner's notes win.

- **12% of Indians are seniors today, 20% by 2050:** the owner asked for these figures. UNFPA's India Ageing Report supports 2050 (20.8%). Published figures for today are nearer 11%, so UNFPA is cited only for 2050.
- **North Bengaluru figures (45,000+, 35%, 68%)** and the 2,000+ trips and 1,200+ visits come from the Rashmi Sarathi proposal. The trips and visits are targets, not results, so keep the word "target".
- **Owner's notes of 26 December 2026** added the Alzheimer's talk, the Dementia India Alliance membership, the L&T Raintree Caregivers' Circle, and the focus on villages around Rajankunte. The rest of those notes was already on the site.
- **The L&T Raintree senior community event is postponed** (owner, 31 December 2026). It stays on `events` without a date, because the page intro says undated events are still being fixed. Add the new date when the owner gives it.
- **Left out on purpose:** individual donors and amounts, the sums requested for the new proposals, internal action items, and any mention of a helpline strip on `mental-health` (removed on 31 December 2026; the number is still on `directories`). Do not add these without asking.
- The van photos in the deck are stock images of a US vehicle. Do not use them.
- Check photos for banners reading "EcoSparsh" before using them.
- `images/EcoSparshLogo.jpeg` is the old logo and is not used. The site uses `images/eco-sparsh-logo.png`. Its ® was cut off at the edge, so on 29 December 2026 the image was widened to 730px and the mark redrawn in full.
- Roles follow the Rev 13 executive committee table. The deck spells some names several ways. The site uses Usha Narayanan, Dinesh Shriyan, Bhavani Ananth and Dhanalakshmi.

## Open questions for the owner

1. Confirm that a Caregivers' Circle is running at L&T Raintree (named on `projects` and `caregivers`), and that the speaker of the Alzheimer's talk on `projects` is happy to be named.
2. Confirm that the Senior Circle coordinators named on `elder-care` are happy to be listed.
3. Contact details are still needed for Sunanda, Raksha Hospital and Maarga MindCare on `directories`, plus the resources listed there as "Coming to this page".
4. Photos are missing for Ramana Annavarapu, N.N. Harish Uthaiah and Ruhina Saif (initials are shown). To add one, save a square JPG in `images/team/` and set `photo` in `team.json`.
5. A photo of the real Rashmi Sarathi van is needed for `projects`, and one that suits `pillars`.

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
- The name is the same in both: always **ECO Sparsh**.

**Look:** white slides, Trebuchet MS headings, Arial body, headings and icons in one blue, key numbers in orange. The colours are stored in the file's theme.

**Do not judge the deck in macOS Preview or Quick Look.** They draw leftovers from earlier slides on later ones and swap pictures. A plain test deck did the same, so the fault is in macOS, not the file. Check it in Keynote or PowerPoint. To share it, export a PDF from Keynote. Rendering one slide at a time with `qlmanage` hides the bug, and Quick Look does not draw the two charts on slide 15.
