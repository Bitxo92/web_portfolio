---
name: Alejandro Patiño Portfolio
description: A developer's portfolio lit like a synthwave night, in neon tubes over an indigo sky.
colors:
  bg-base: "#07061a"
  bg-elevated: "#120d30"
  border-subtle: "#2e2858"
  sky-indigo: "#0d0a2c"
  sky-violet: "#170b38"
  sky-midnight: "#0b0b2b"
  sky-plum: "#150a33"
  text-primary: "#f5f3ff"
  text-secondary: "#b9b5dd"
  text-muted: "#7e7aa8"
  neon-violet: "#a855f7"
  neon-violet-soft: "#c084fc"
  neon-violet-core: "#f3e2ff"
  neon-cyan: "#22d3ee"
  neon-cyan-core: "#ddfbff"
  neon-pink: "#ec4899"
  neon-pink-core: "#ffe0f0"
  neon-terminal: "#2bff88"
  neon-terminal-core: "#d6ffe5"
  tube-violet: "#b347ff"
  tube-cyan: "#00e1ff"
  tube-pink: "#ff2d95"
  brand-email: "#ff5c7a"
  brand-email-core: "#ffd9e0"
  brand-linkedin: "#3b9bff"
  brand-linkedin-core: "#dcebff"
  brand-github: "#40e0d0"
  brand-github-core: "#d5fbf5"
typography:
  display:
    fontFamily: "Tilt Neon, Space Grotesk, ui-sans-serif, sans-serif"
    fontSize: "120px"
    fontWeight: 400
    lineHeight: "112px"
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Tilt Neon, Space Grotesk, ui-sans-serif, sans-serif"
    fontSize: "72px"
    fontWeight: 400
    lineHeight: "76px"
    letterSpacing: "-0.01em"
  script:
    fontFamily: "Neonderthaw, cursive"
    fontSize: "88px"
    fontWeight: 400
    lineHeight: "84px"
  title:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: "52px"
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "28px"
  body-lg:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "30px"
  body:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "26px"
  body-sm:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "22px"
  label:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: "20px"
  terminal:
    fontFamily: "VT323, ui-monospace, monospace"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: "26px"
    letterSpacing: "0.02em"
  terminal-display:
    fontFamily: "VT323, ui-monospace, monospace"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: "44px"
rounded:
  bar: "2px"
  tile-sm: "11px"
  tile: "14px"
  tile-lg: "15px"
  card-sm: "16px"
  row: "18px"
  card: "22px"
  pill: "9999px"
spacing:
  gutter-phone: "20px"
  gutter-tablet: "48px"
  gutter-desktop: "40px"
  stack-sm: "16px"
  stack-md: "24px"
  stack-lg: "36px"
  stack-xl: "56px"
  section-phone: "72px"
  section-tablet: "96px"
  section-desktop: "120px"
components:
  button-primary:
    backgroundColor: "{colors.tube-violet}"
    textColor: "{colors.text-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "15px 28px"
  button-outline:
    backgroundColor: "rgb(34 211 238 / 0.04)"
    textColor: "{colors.neon-cyan-core}"
    rounded: "{rounded.pill}"
    padding: "15px 28px"
  social-button:
    backgroundColor: "rgb(255 92 122 / 0.06)"
    textColor: "{colors.brand-email-core}"
    rounded: "{rounded.pill}"
    size: "48px"
  social-button-lg:
    rounded: "{rounded.pill}"
    size: "60px"
  nav-pill:
    backgroundColor: "rgb(18 13 48 / 0.7)"
    rounded: "{rounded.pill}"
    padding: "10px 10px 10px 26px"
  nav-link:
    textColor: "{colors.text-secondary}"
    typography: "{typography.label}"
    padding: "6px"
  nav-link-active:
    textColor: "{colors.neon-violet-core}"
  service-card:
    backgroundColor: "rgb(255 255 255 / 0.04)"
    rounded: "{rounded.card}"
    padding: "28px"
  service-card-row:
    backgroundColor: "rgb(255 255 255 / 0.04)"
    rounded: "{rounded.card}"
    padding: "24px"
  service-card-compact:
    backgroundColor: "rgb(255 255 255 / 0.04)"
    rounded: "{rounded.card-sm}"
    padding: "12px 14px"
  icon-tile:
    rounded: "{rounded.tile-lg}"
    size: "52px"
  icon-tile-sm:
    rounded: "{rounded.tile-sm}"
    size: "40px"
  contact-row:
    backgroundColor: "rgb(255 255 255 / 0.05)"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.row}"
    padding: "14px 16px"
  menu-button:
    backgroundColor: "rgb(255 255 255 / 0.06)"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
    size: "44px"
---

# Design System: Alejandro Patiño Portfolio

## Overview

**Creative North Star: "Neon Dusk"**

The site is a developer's portfolio lit like a synthwave night. Every page sits under one indigo-to-violet sky with blurred aurora light, a starfield and a violet perspective grid floor. Neon-tube lettering names him and each section. Nothing is lit from above: surfaces glow from inside, from a small, fixed set of neon tubes. The system was drawn in the user's Figma file (`O1B97AqVbP14FbtSiuTPYA`, "Neon Dusk" page and variable collection), and the code mirrors that collection's variables and effect styles one to one.

Density is low and theatrical. Each section is a stage: a neon title centred over its own aurora, then a few large elements (portrait, monitor and keyboard, contact rows) with generous air between them. Copy is set plainly in Space Grotesk so that the neon is only ever the titles, the edges and the light. The site is dark only; there is no light theme (a binding brand commitment).

**Key Characteristics:**
- One night sky behind everything: gradient, aurora, starfield, grid floor.
- Neon tubes in three colours, one job each: violet for identity and active state, cyan for labels and secondary actions, pink for the caret, the greeting and the primary gradient. Terminal green is a fourth, scoped to the Tech Stack monitor screen.
- Glow is built from layered, blurred, zero-offset shadows. Each layer is tighter and brighter towards the core.
- Translucent glass surfaces with a hairline violet edge, never opaque panels.
- Four self-hosted faces, each with its own job: Tilt Neon, Neonderthaw, Space Grotesk, VT323.

## Colors

A near-black indigo night carries three saturated neon tubes, one screen-only terminal green and three channel-only brand neons. Every neon has a pale "core" tint for the lit glyph itself.

### Primary
- **Tube Violet** (`tube-violet`, with **Neon Violet** `neon-violet` and **Violet Core** `neon-violet-core`): the identity colour. It is used for the first name, the accent word of every section title, the logo, the active nav label and its indicator bar, the glass edge, and the About divider tube. Violet Core is the colour of the glyph; Tube Violet is the colour of its light.
- **Violet Haze** (`neon-violet-soft`): softer violet for the mobile menu's active item and the hero scroll cue chevron.

### Secondary
- **Tube Cyan** (`tube-cyan`, with **Neon Cyan** `neon-cyan` and **Cyan Core** `neon-cyan-core`): labels and secondary actions. It is used for the terminal role line, the Download CV outline button, the highlighted words in the About headline, the mobile menu numbers and the keyboard focus ring.

### Tertiary
- **Tube Pink** (`tube-pink`, with **Neon Pink** `neon-pink` and **Pink Core** `neon-pink-core`): warmth and invitation. It is used for the script greeting, the blinking terminal caret, the avatar ring and the pink end of the primary button gradient.

### Channel Neons
- **Email Coral** (`brand-email`/`-core`), **LinkedIn Blue** (`brand-linkedin`/`-core`), **GitHub Teal** (`brand-github`/`-core`): only on the email, LinkedIn and GitHub buttons and contact rows.

### Screen Neon
- **Terminal Green** (`neon-terminal`, with **Phosphor Core** `neon-terminal-core`; tube triplet `tube-terminal`): the machine voice of the Tech Stack monitor, and nothing else. It is used for the screen's phosphor glow, the dim prompt and tags (Terminal Green at 70%), the logo tile edge (35%) and fill (6%), the description (full strength, S terminal glow), the square block cursor and the green desk light under the stand. Phosphor Core is the colour of the lit name.

### Neutral
- **Night Base** (`bg-base`): page floor, the last stop of the sky, body background, scrollbar track.
- **Night Raised** (`bg-elevated`): base of the glass pill nav, and the top of the monitor screen's gradient (Night Raised to Night Base).
- **Dusk Hairline** (`border-subtle`): mobile menu dividers, the monitor bezel and stand edges, scrollbar thumb.
- **Sky stops** (`sky-indigo`, `sky-violet`, `sky-midnight`, `sky-plum`, then `bg-base`): the vertical night gradient at 0 / 20 / 45 / 70 / 100%.
- **Starlight** (`text-primary`): headings, white tube words, primary copy.
- **Lavender Mist** (`text-secondary`): body copy, inactive nav links.
- **Dim Lavender** (`text-muted`): terminal hints, channel labels, footer.

### Named Rules
**The One Tube Per Job Rule.** Violet means identity or "you are here"; cyan means a label or a secondary action; pink means the greeting, the caret or the primary call. Don't add a fourth tube colour, and don't swap tube jobs for variety. The one exception is Terminal Green, which lives only on the Tech Stack monitor screen (and the desk light that screen casts) as its machine voice; it never leaves that screen.

**The Channel Colour Rule.** The coral, blue and teal brand neons belong only to the email, LinkedIn and GitHub controls. They never decorate anything else.

**The Lit Core Rule.** A neon glyph is drawn in its pale core tint (`*-core`, or `text-primary` for white tubes) and haloed in its saturated tube colour. It is never drawn in the saturated colour on its own.

## Typography

**Display Font:** Tilt Neon (with Space Grotesk, sans-serif)
**Script Font:** Neonderthaw (with cursive)
**Body Font:** Space Grotesk, variable 300–700 (with ui-sans-serif, system-ui)
**Label/Mono Font:** VT323 (with ui-monospace)

**Character:** Tilt Neon's rounded, single-stroke letters read as bent glass tubing. Neonderthaw is a hand-bent script sign. Space Grotesk keeps the copy clear and technical between them. VT323 is the terminal voice of a developer's prompt. All four faces are self-hosted from `public/fonts`, with latin and latin-ext subsets and `font-display: swap`.

### Hierarchy
- **Display** (Tilt Neon 400, 64 / 96 / 120px across phone / tablet / desktop, 62 / 92 / 112px line-height, −1% tracking): the hero name only. The two lines are a violet tube and a white tube.
- **Headline** (Tilt Neon 400, 40/44px on phones and 72/76px from tablet up, −1% tracking): section titles. The pattern is always a white tube word followed by a violet tube word ("About Me", "Tech Stack", "Let's Connect").
- **Script** (Neonderthaw 400, 52 / 68 / 88px, rotated 4°): the pink "Hi, I'm" greeting only.
- **Title** (Space Grotesk 700, 28/34px on phones, 40/46px for the About headline on tablet, 48/52px from tablet up elsewhere and on desktop, −1.5 to −2% tracking, soft white glow): in-section headlines under the neon title.
- **Card Title** (Space Grotesk 500, 20/28px): service card headings from tablet up. On phones the service card title is 700 at 16/20px.
- **Body Large** (Space Grotesk 400, 18/30px): hero and contact lede from tablet up.
- **Body** (Space Grotesk 400, 16/26px, `text-secondary`): running copy. The hero lede is capped at 520–600px wide.
- **Body Small** (Space Grotesk 400, 14/22px): service card copy, the About story on phones, the footer.
- **Label** (Space Grotesk 500, 15/20px): desktop nav links. Button labels use the same family at 700, 16/20px.
- **Terminal** (VT323 400, 18–22px, +0.02–0.04em tracking): the logo `<Portfolio />`, hints, channel labels and menu numbers. **Terminal Display** (VT323, 22 / 30 / 40px) is the typed `> role` line with its pink caret.
- **Monitor screen** (VT323 throughout, sizes × `--m`; Compact on phones / Large from tablet): the prompt and tags at 16/18 / 18/20px in dim Terminal Green, the technology name at 32/32 / 40/44px in Phosphor Core with the M terminal glow, the description at 20/22 / 22/26px in Terminal Green with the S terminal glow. The layout is the same at every size.

### Named Rules
**The Neon Is For Names Rule.** Tilt Neon and Neonderthaw set names and section titles only. Copy, buttons and cards stay in Space Grotesk.

**The Prompt Voice Rule.** VT323 marks machine-voice text: the prompt, hints, channel labels and indices. It doesn't set sentences of copy, with one exception: the Tech Stack monitor screen is a terminal, so its entire content (prompt, name, tags and the two-sentence description) is VT323 output.

## Layout

The page is one centred column of full-bleed sections. The content container is 1280px max with 20px gutters on phones, 48px from tablet (md ≥768px) and 40px from 1280px. At 1440px this gives the design's 120px outer margins and 1200px content. Breakpoints: phone below 768px, tablet md ≥768px, desktop lg ≥1024px.

- **Section rhythm:** vertical padding of 72px on phones, 96px on tablets and 120px on desktop (Tech Stack and Contact). Contact keeps extra bottom room (190–214px) for its grid floor. Anchored sections clear the floating nav with a 96px scroll margin.
- **Section anatomy:** a centred neon headline, then 36–56px of air, then the content. Inner stacks use gaps of 16, 24 and 28px; two-column splits use a 64px gutter.
- **Desktop to phone:** two-column hero and contact rows collapse into a single centred column. The hero reorders as greeting, portrait, name, role, description, buttons, using `display: contents` and `order` rather than duplicated markup. Service cards go from three vertical cards on desktop to full-text horizontal rows on tablet and compact one-line rows on phones.
- **About split:** on phones the About block reads headline, story, then two equal-width capsule buttons side by side (10px gap), with the icons dropped. On tablet it becomes two columns: a 330px column with the headline and full-width stacked buttons, a 2px violet tube divider, then the story. Desktop widens the first column to 520px and sets the buttons inline.
- **Hero scroll cue:** the VT323 "SCROLL" cue with its violet chevrons sits 22px above the hero's bottom edge from tablet (md) up. Phones don't show it.
- **The sky is per section:** each section places its own two or three aurora lights behind its content (`-z-10`, `isolate`), each dimmed to 50–100% opacity to balance the section (Tech Stack pink at 50%, About violet at 60% and pink at 70%). The hero and contact sections end on the grid floor.
- **Scaled scenes:** the Tech Stack stage scales with two variables, not separate layouts. `--u` (px per keyboard unit) is capped at 0.42 / 0.86 / 1px on phone / tablet / desktop and shrinks further with the column width (container query) and the screen height, so the section fits one screen. `--m` (px per monitor design pixel) is `--u` ÷ 0.42 on phones and ÷ 0.86 on tablets; on desktop it is 1.174 × `--u`, growing up to 1.7 × `--u` on wide, short screens without reaching the keyboard.
- **Tech Stack stage:** the monitor rig is on the left and the keyboard on the right at every breakpoint. On phones and tablets the monitor sits upper-left and the keyboard below, flush right, overlapping the rig so the stand base hides behind the keyboard's back edge. On desktop the keyboard sits flush right in front of the monitor's lower-right corner.
- **Language length:** labels and layouts must fit the longer Spanish strings once EN/ES parity is built (a PRODUCT.md requirement).

## Elevation & Depth

Depth is light, not lift. Surfaces don't cast drop shadows upward. They emit light outward through stacked, zero-offset, blurred shadows, and they sit in front of a sky that is itself layered (gradient, aurora, stars, grid). The only conventional shadow is the deep, dark ambient under glass (`0 24px 48px` at 45% night), which makes glass float above the sky. All recipes are Tailwind utilities in `src/styles/tokens.css`, mirrored from the Figma effect styles.

### Shadow Vocabulary
- **Neon text XL** (`neon-text-xl-violet`, `neon-text-xl-white`; 5 layers, 3–96px): display and headline tubes.
- **Neon text M** (`neon-text-m-pink`, `neon-text-m-cyan`, `neon-text-m-terminal`; 4 layers, 2–36px): the greeting script, the terminal role line and the monitor's technology name.
- **Neon text S** (`neon-text-s-violet`, `-cyan`, `-terminal`, `-white`; 3 layers, 2–14px): the logo, the active nav label, the outline button label, the About title, the monitor's description.
- **Soft glow text** (`glow-text-white`, `-cyan`, `-violet`; 3 layers, 3–34px): Space Grotesk headings and the mobile menu's active state.
- **Tube glow** (`tube-glow` plus a `tube-<colour>` triplet: violet, cyan, pink, terminal, email, linkedin, github): an outer 22 / 8 / 2px halo plus a 6px inner glow, for every outlined neon object (buttons, icon tiles, indicator bars, the caret, the divider).
- **Icon glow** (`icon-glow` with a `tube-*` triplet): three stacked `drop-shadow` filters that follow the icon's stroke, not its box.
- **Glass** (`glass-card`, `glass-pill`): `inset 0 1px 0` white at 10% as a top light, plus `0 24px 48px rgb(3 2 13 / 0.45)` ambient, with a 12px backdrop blur.

### Named Rules
**The Core-Out Glow Rule.** Every glow stacks from a tight, bright core to a wide, faint halo. Offsets stay at zero. A single flat shadow layer is not a glow.

**The Recipe Not Literal Rule.** New neon objects use the `tube-glow` / `neon-text-*` / `glow-text-*` / `icon-glow` utilities with a `tube-*` colour. Don't hand-write new text-shadow stacks.

## Shapes

The shapes are soft and bent like tubing. Actions and the nav are full capsules (9999px). Containers have generous rounding that steps down with size: cards 22px, contact rows 18px, icon tiles 14–15px. The monitor scales its radii with `--m`: bezel 16 / 20px, screen 6 / 8px, logo tile 7 / 9px (Compact / Large), and the stand's base plate is an ellipse. Indicator bars and the caret are 2px-rounded slivers, and the portrait is a circle. Edges are 1–2px lines: hairline violet on glass, 1.5–2px pale-core outlines on tubes. Clipping is circular (portrait) or follows the radius. Nothing has a sharp 0px corner except full-bleed sections.

## Components

### Buttons
Tactile glowing capsules that rise slightly when touched.
- **Shape:** full capsule (9999px), 15px × 28px padding, Space Grotesk 700 16/20px, optional 18px trailing icon at a 10px gap. The icon can be hidden per breakpoint (`iconClassName`); the About buttons drop it on phones, where they share the row at equal width with 12px side padding.
- **Primary (Contact):** a left-to-right gradient from Tube Violet to Tube Pink, a 1.5px Pink Core edge, a pink tube glow and Starlight text.
- **Outline (Download CV):** cyan at 4% fill, a 2px Cyan Core edge, Cyan Core text with the small cyan neon text glow, and a cyan tube glow.
- **Hover / Focus:** lifts 2px with brightness 110% over 200ms ease-out. Focus shows the global 2px cyan outline at a 3px offset.

### Social Buttons
Round neon tubes, one per contact channel.
- **Shape:** circle, 48px (60px on hero desktop and contact tablet), with a 22–26px lucide icon.
- **Style:** the channel colour at 6% fill, a 1.5px channel-core ring, a channel tube glow, and a core-tinted icon with icon glow.
- **Hover:** scales 105% over 200ms.

### Cards / Containers
- **Service card:** a glass card whose icon tile (1.5px core ring, tone at 6% fill, tube glow) and text change shape by breakpoint. The tones rotate between cyan, pink and violet.
  - **Phone:** a compact horizontal row with a 16px radius and 12 × 14px padding. A 40px tile (11px radius, 18px icon) sits beside a 16/20px bold title and a one-line 14/22px summary (the `summary` field).
  - **Tablet:** a horizontal row with a 22px radius and 24px padding. A 52px tile (15px radius, 24px icon) sits beside a 20/28px medium title and the full body copy.
  - **Desktop:** a vertical card with a 22px radius, 28px padding and 14px internal gap: tile, title, full body.
- **Glass:** white at 4% fill, a 1px violet edge at 22%, a 12px backdrop blur. The pill variant uses Night Raised at 70% with a violet edge at 30%.

### Contact Rows
Desktop-only rows (Figma "Contact Link"). Each row has an 18px radius, white at 5% fill and a 1px channel edge at 40%. Inside are a 48px channel tile (14px radius, channel colour at 14%), a VT323 uppercase muted channel label over the handle, and an arrow-up-right icon. On hover the edge goes fully saturated and a two-layer channel glow (10px / 30px) appears. Below lg, the social buttons replace these rows.

### Navigation
- **Desktop / tablet:** a floating glass pill, fixed 16–20px from the top inside the container. The terminal logo sits on the left and the links on the right. Links are Label type in Lavender Mist, with Starlight on hover. The active link (`aria-current="location"`, tracked by scroll position) turns Violet Core with the small violet glow, plus an 18 × 3px violet tube bar underneath.
- **Phone:** a 44px dark glass circle (white at 6% fill, a 1px violet edge at 45%) with a white 20px icon in a soft violet halo (drop-shadows of 9px at 55% and 28px at 25%) opens a full-screen dialog with the same night sky. The dialog lists numbered links (VT323 "01" plus a 36px bold label, with Dusk Hairline dividers) and places the social buttons over the grid floor. The active item is cyan for the number and Violet Haze for the label. Escape closes the dialog and focus returns to the button.

### Section Heading
A centred Tilt Neon pair: a white tube word followed by a violet tube word. It is 40/44px with −0.4px tracking and a 12px gap on phones, and 72/76px with −0.72px tracking and a 22px gap from tablet up. It wraps when needed.

### Neon Sky (signature)
`PageBackground` (the five-stop gradient), `Aurora` (pre-blurred violet, cyan and pink SVG lights placed per section), `Starfield`, and `SynthwaveGrid` (a perspective floor that fades in from the top, with an optional pink-violet-cyan horizon line). The sky is built from static assets with no runtime particles, which keeps scrolling smooth.

### Backlit Keyboard (signature)
The Tech Stack is a 3D keyboard of translucent keys. Each key has a brand-tinted under-glow at z 1, a skirt at z 6 and a cap at z 22. A pressed key sinks to z 10 with a 2px Starlight edge and a stronger glow. Keys use roving focus with arrow keys and show a 3px cyan focus ring. The selected key's entry prints on the Terminal Monitor beside it. The hint line reads "press a key" on fine pointers and "tap a key" on touch screens.

### Terminal Monitor (signature)
A flat-screen monitor on a stand, running a terminal that prints the selected technology. It is Compact on phones and Large from tablet up, with every size in monitor pixels × `--m`.
- **Body:** a dark indigo bezel (`#0d0a24`) with a Dusk Hairline edge (1.25 / 1.5px) and a soft violet halo, a violet power LED (Violet Core with a violet tube glow) on the chin, and a neck and elliptical base plate in the same materials. The base plate lies on the keyboard's desk plane (48° tilt, same perspective), and a blurred Terminal Green ellipse on the desk is the screen's light falling there.
- **Screen:** a Night Raised to Night Base gradient with a blurred green phosphor glow in the top-left corner and a diagonal white glass sheen (8% fading out by 45%).
- **Content:** the dim prompt `~/stack$ cat <id>.md`, then a logo tile (green 35% edge, 6% fill) beside the VT323 name and dim tags (on one line; the tags wrap below only when a long name leaves no room), then the description, ending in a blinking square green block cursor (1em, 1.05s steps). On phones the screen widens to the column (capped at 400 design px) and the monitor is centred.
- **Typing:** on each key press the command types (42ms per character), pauses 180ms for Enter, then the output streams in (9ms per character). The first run waits until the screen is half in view. Under reduced motion the finished entry shows at once. A visually hidden polite live region announces each entry once (name, tags, description) instead of letter by letter.

### Terminal Role Line
A VT323 cyan `> role` line, typed by Typed.js, followed by a blinking pink tube caret (1.05s steps). With reduced motion, the first role is shown statically and the caret holds still.

## Do's and Don'ts

### Do:
- **Do** take every colour from the `@theme` tokens in `src/styles/tokens.css` and every glow from its utilities (`neon-text-*`, `glow-text-*`, `tube-glow` + `tube-<colour>`, `icon-glow`, `glass-card`, `glass-pill`).
- **Do** set section titles as a white tube word followed by a violet tube word in Tilt Neon.
- **Do** draw neon glyphs in their core tint and let the saturated tube colour be the halo (The Lit Core Rule).
- **Do** give each new section its own aurora lights behind the content, and keep the whole page on the one night gradient.
- **Do** keep components in their feature folder (`src/features/<feature>/{components,hooks}` plus `<feature>.data.js`), and move only cross-feature UI and layout to `src/shared/{ui,layout}`.
- **Do** respect `prefers-reduced-motion`: animations collapse to 0.01ms, typing stops (the monitor shows its entry at once), smooth scroll turns off, and the Motion scroll reveals (`Reveal`, `RevealGroup`) drop the slide and keep only the fade.
- **Do** keep the global focus ring (2px Neon Cyan, 3px offset) visible on every interactive element.

### Don't:
- **Don't** add a light theme or a light surface. Neon Dusk is dark only.
- **Don't** use the email, LinkedIn or GitHub brand neons outside their own channel controls.
- **Don't** introduce a fourth tube colour, or use cyan or pink for identity and active state. Terminal Green is the one scoped exception: it stays on the Tech Stack monitor screen and its desk light.
- **Don't** use opaque, flat panels or offset drop shadows. Containers are glass and glow from the core out.
- **Don't** set copy, buttons or card text in Tilt Neon or Neonderthaw.
- **Don't** add runtime particle or canvas backgrounds to the sky. The page once lagged from a particle background, and the sky is built from static layers.
