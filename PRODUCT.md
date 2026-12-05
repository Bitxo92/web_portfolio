# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences with **equal weight** (confirmed 2026-12-05; this replaced "employers first"):

- **Clients.** Businesses, founders and individuals who need a web app or a mobile app built. They want to know what he builds, how working with him goes, and how to start a project.
- **Employers.** Hiring managers and tech recruiters deciding whether to interview him for a developer role. They arrive from a CV, LinkedIn or GitHub, usually skim quickly, often on a phone, and want to know what he can build, what backs it up, and how to get the CV or reach him.

Neither audience should have to read past the other's material to find their next step.

The repository's README presents it as an open-source portfolio template. Developers reusing that template were offered as an audience and not chosen; they are not a design driver.

## Product Purpose

A personal portfolio for Alejandro Patiño, a full-stack software developer based in Galicia, Spain. It exists to turn a visit into a next step: a client enquires about a project, or an employer opens the CV or gets in touch about a role. Both count as success equally.

## Positioning

A commercial software developer who builds products end to end on two specialisms (confirmed 2026-12-05):
- **Web apps:** React front ends on FastAPI back ends.
- **Multiplatform native apps:** Flutter, for iOS and Android from one codebase.

This includes the backend, payments, notifications and architecture behind them. The site presents this as a single identity, not a rotating list of separate roles. Other technologies on the CV (Django, Node.js and so on) support this identity; they are not part of the headline.

What a neighbouring junior portfolio cannot truthfully copy:
- shipped cross-platform mobile work on Flutter + Supabase, with Stripe payments and Firebase push notifications (QbitDynamics; DogWalkz);
- set the app architecture, design patterns, Git conventions (Pull Requests, Conventional Commits) and development guides for a team;
- works natively in English and also in Spanish and Galician, including translating technical documentation between English and Spanish.

## Operating Context

- Single-page site with sections in this order: Hero, About, Tech Stack, Let's Connect, then a footer. There is no projects section (removed by the user, 2026-12-05). A catch-all route serves the 404 page.
- Visitors evaluate it next to his CV (PDF), LinkedIn profile and GitHub (`Bitxo92`). Project cards link to GitHub repositories.
- Dark only; there is no theme toggle (see Brand Commitments).
- Hiring context: a recent graduate (June 2025) with a junior role and freelance work behind him, competing for developer roles.

## Capabilities and Constraints

- Stack in place: React 19, Vite 7, Tailwind CSS 4, Typed.js, lucide-react, react-router-dom. Code is organised by feature (`src/features/*`) with a shared layer (`src/shared/*`). Fonts are self-hosted.
- Current functions: section navigation with an active-section indicator, full-screen mobile menu, CV download, email/LinkedIn/GitHub links, and an interactive 3D Tech Stack keyboard that shows what each technology does for a client.
- **Bilingual requirement (confirmed, not yet built):** the site must work in English and Spanish, with a way to switch language. Both languages have equal standing, so copy, layouts and button labels must also fit the longer Spanish strings. No i18n mechanism exists yet.
- **Performance matters:** a particle background was removed because it made the page lag (commit fe4758b). Heavy ambient effects that cost scroll or frame performance are a known risk.
- Several logos (tech skills, GitHub, React, Tailwind) load from third-party CDNs at runtime. The Contact section also fetches a Lottie animation from lottie.host but never renders it.

**Decided (2026-12-05)**
- No availability claim: the site doesn't say he is open for projects or available. The approved Neon Dusk design labels the client action "Contact" (2026-12-05; this replaced the earlier "Start a project" wording).
- Contact runs through the email, LinkedIn and GitHub links (icons with labels). There is no enquiry form and no backend.

**Open decisions**
- Which contact email is canonical: the address on the site differs from the one on the CV.
- Whether he is looking for on-site roles in Galicia, remote roles, or both.
- Whether the repository stays maintained as a public template alongside being his portfolio.

## Brand Commitments

- Name as shown: Alejandro Patiño. Full name on the CV: Alejandro Patiño García.
- **Neon title lettering (binding, 2026-12-05):** section and display titles are set as glowing neon lettering, as in the live site and the Figma "Neon Dusk" design.
- **Neon Dusk sky background, dark only (binding, 2026-12-05):** the background from the Figma "Neon Dusk" design is kept: a deep indigo-to-violet night gradient with aurora glows, a starfield and the synthwave horizon grid. There is no light theme.
- **Figma design file:** "Portfolio-Webpage" (Figma key `O1B97AqVbP14FbtSiuTPYA`). Its "Neon Dusk redesign" page is the earlier redesign that these two commitments come from.
- No other voice, logo or identity rules have been made binding. Layout, components and body type are open for the redesign.

## Evidence on Hand

- **CV:** `public/AlejandroPatino_SoftwareDeveloperCV.pdf`, **Spanish only**. No English CV exists yet; a bilingual site will need one or must link the Spanish one with a clear label.
- **Experience (from the CV):** Junior Programmer at QbitDynamics S.L., Mar–Jun 2025 (Flutter + Supabase apps, Stripe, Firebase Messaging, architecture, Git conventions, documentation, client technical support). Freelance developer since Feb 2024 (custom websites, SEO setup, technical support and hardware builds, EN↔ES technical documentation translation).
- **Education:** Multiplatform Application Development (DAM), IES Leliadoura, June 2025. Average 9.7, graduated with Matrícula de Honor.
- **Projects:** one, DogWalkz: a Flutter + Supabase app connecting dog owners with local walkers, using Firebase and Stripe. GitHub: Bitxo92/DogWalkz. Banner: `public/projects/DogWalkz_Banner.svg`.
- **Images:** `public/avatar.png` (portrait avatar) and `public/avatar_laptop_dog.svg` (illustration).
- **Skills listed:** HTML/CSS, JavaScript, React, Tailwind, Node.js, Django, Flutter, Android Studio, Firebase, Supabase, MongoDB, MySQL, SQLite, PostgreSQL, Java, Python, Dart. The CV adds Docker, Figma, Balsamiq, Linux and Odoo. **FastAPI** is a stated specialism (2026-12-05) but does not appear on the CV or the site yet.
- **Absent, never fabricate:** testimonials, client names or logos, metrics (users, downloads, performance figures), app store listings, additional projects, employer endorsements, an English CV.

## Product Principles

1. **Two audiences, one page.** A client and an employer each find their own question answered and their own next step without wading through the other's material.
2. **Proof over adjectives.** Each claim points to something real: shipped work, a role, a repository, the CV. Specific facts beat words like "passionate" or "innovative".
3. **One identity.** A full-stack developer for web and mobile, said once and plainly, not split across many job titles.
4. **Language parity.** English and Spanish are equals. Nothing ships in one language only.
5. **Performance is part of the impression.** For a developer's portfolio, a slow or janky page counts against the developer.
