---
version: 1
slug: "src-pages-home-jsx"
primary_target: "src/pages/Home.jsx"
related_targets: []
---

# Surface brief: portfolio home (Rótulo redesign)

**Scope:** the single-page portfolio (`src/pages/Home.jsx` and its sections). Visitor mode: **Persuade**. The first deliverable is a Figma design: file `O1B97AqVbP14FbtSiuTPYA`, new page "Portfolio — Rótulo". The existing "Portfolio — Neon Dusk redesign" page stays untouched and supplies the pinned sky, tokens and glow styles. The code implementation follows once the Figma design is approved.

**Audience and actions:** clients and employers with equal weight. A client clicks "Start a project", which leads to the email, LinkedIn and GitHub links. An employer clicks "Hiring? CV (PDF)" or uses the same contact links. There is no projects section; proof comes from deliverables and track record.

**Constraints**
- Pinned by the user: neon title lettering, and the Neon Dusk sky (dark only).
- No availability claim and no enquiry form.
- EN/ES parity, with a language switch.
- Reduced motion respected; no endless loops.
- Readable sans for copy; no pixel font in paragraphs.
- Tap targets of 44px or more.

**Unresolved:** canonical email, English CV, remote or on-site.

## Direction contract

THESIS: His practice is one lit shopfront on a Neon Dusk night street. The neon sign names him, two lit windows hold the two things he builds, and the door is the way in. It refuses the category default: "Hi, I'm" with typed roles, an avatar ring, a skill-logo wall and a project-card grid.

OWN-WORLD
- **Ground:** the pinned Neon Dusk night sky (indigo #07061A to violet, aurora, starfield) over a dark facade (#0D0A24, #120D30) with a #2E2858 trim.
- **Neon tube signs, one colour per job:** violet #A855F7 for the name and main action; cyan #22D3EE for the web window; pink #EC4899 for the mobile window and door.
- **Shop objects:** lit window glass panels, etched enamel plates, a felt letterboard with white letters, a door with a glass panel.
- **Street:** the synthwave grid is the pavement.
- **Type:** neon lettering only on signs and titles; a plain sans for copy.

STORY: The visitor reads his name, then what he builds (web apps with React + FastAPI, mobile apps with Flutter for iOS and Android), then how working with him goes, then the track record that backs it. A client steps through the door ("Start a project") to email, LinkedIn or GitHub. An employer takes the CV plaque. Both trust it because every line is a fact.

FIRST VIEWPORT: Desktop 1440×900.
- **Nav:** links in the fascia band at the top, with the language sticker ("English spoken · Se habla español").
- **Sign:** "ALEJANDRO PATIÑO" neon sign centred on the facade, about 110px, hung on two rods.
- **Windows:** two lit windows: cyan "Web apps · React + FastAPI" on the left, pink "Mobile apps · Flutter · iOS & Android" on the right.
- **Door:** in the centre, with his portrait behind the glass and a pink neon "Start a project" sign as the primary action.
- **Plaque:** "Hiring? CV (PDF)" to the right of the door.
- **Pavement:** the synthwave grid at the base.
- **Mobile 390:** the sign stacks to two lines, the windows stack, and the door action stays reachable.

FORM: "Rótulo, the neon storefront", position 1 on the ordered list of seven (Impeccable's pick, chosen by the user over the assigned Verbena). seed:deb5a1535cc59237

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
