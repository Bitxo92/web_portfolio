---
version: 1
slug: "src-pages-homepage-jsx"
primary_target: "src/pages/HomePage.jsx"
related_targets: []
---

# Surface brief: portfolio home (Neon Dusk)

**Scope:** the single-page portfolio (`src/pages/HomePage.jsx`), built from the Figma page "Portfolio — Neon Dusk redesign" (file `O1B97AqVbP14FbtSiuTPYA`). Visitor mode: Persuade. The Rótulo page in the same file is an unbuilt alternative.

**Audience and actions:** clients and employers with equal weight. The actions are email, LinkedIn and GitHub (no form), plus the CV PDF from About. There is no projects section; the user removed it.

**Constraints**
- The user pinned the neon title lettering and the Neon Dusk sky (dark only).
- No availability claim.
- Respect reduced motion.
- Self-hosted fonts.
- Feature-based code structure (`src/features/*`, `src/shared/*`).

**Unresolved**
- Canonical email.
- English CV.
- EN/ES parity, which PRODUCT.md requires but the design doesn't include yet.

## Direction contract

THESIS: A developer's portfolio lit like a synthwave night. Neon-tube lettering names him and his sections over an indigo sky with aurora light, a starfield and a perspective grid floor. It refuses a flat, light, template page; every surface glows from the same small set of neon tubes.

OWN-WORLD:
- **Sky:** a night gradient from #0d0a2c via #170b38 and #0b0b2b to #07061a, with blurred violet, cyan and pink aurora, a starfield, and a violet perspective grid floor.
- **Neon tubes, one colour per job:** violet #b347ff for identity and active state, cyan #00e1ff for labels and secondary actions, pink #ff2d95 for the caret and greeting.
- **Brand neons:** used only for email, LinkedIn and GitHub.
- **Glass cards:** white at 4%, 1px violet edge.
- **Type:** Tilt Neon for neon titles, Neonderthaw for the greeting script, Space Grotesk for copy, VT323 for terminal labels.

STORY: The visitor meets "Hi, I'm Alejandro Patiño" with a typing role line and his neon-ringed portrait, then reads what he does (About: headline, story, three service cards). They press keys on a backlit 3D Tech Stack keyboard, and a flat-screen monitor beside it types out, terminal-style in green, what each tool is and what it does for a client. Then they reach out by email, LinkedIn or GitHub in Let's Connect.

FIRST VIEWPORT: Desktop 1440×900.
- **Nav:** a floating glass pill at the top.
- **Left (from x=120):** neon "Hi, I'm" (88px script, pink), "Alejandro / Patiño" (120px Tilt Neon, violet over white), "> role" (VT323 40px, cyan, pink caret), a one-line description.
- **Right:** the 468px avatar inside a pink neon ring with cyan and violet arcs and four orbiting tech logos. Three neon contact buttons are centred beneath it.
- **Bottom:** the grid floor and a "SCROLL" cue.
- **Phone 390:** greeting, avatar, name, role, description, buttons, all centred.

FORM: Neon Dusk, the user's own Figma design, implemented as drawn. seed: none (pinned): "figma looks good, start implementing the figma design"

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
