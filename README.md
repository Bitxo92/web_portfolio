<h1 align="center">Alejandro Patiño · Developer Portfolio</h1>

<p align="center">
  My personal portfolio: a single-page site lit like a synthwave night. Neon-tube lettering, an aurora sky over a perspective grid floor, and a 3D backlit keyboard whose keys print each technology on a terminal monitor.
</p>

<p align="center">
  <a href="https://react.dev"><img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=61DAFB"></a>
  <a href="https://vite.dev"><img alt="Vite 7" src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white"></a>
  <a href="https://tailwindcss.com"><img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white"></a>
  <a href="https://motion.dev"><img alt="Motion 12" src="https://img.shields.io/badge/Motion-12-FFF312"></a>
  <a href="https://reactrouter.com"><img alt="React Router 7" src="https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white"></a>
  <br>
  <a href="https://nodejs.org"><img alt="Node.js 20.19 or newer" src="https://img.shields.io/badge/Node.js-%E2%89%A5_20.19-5FA04E?logo=nodedotjs&logoColor=white"></a>
  <a href="public/manifest.webmanifest"><img alt="Installable PWA" src="https://img.shields.io/badge/PWA-installable-5A0FC8?logo=pwa&logoColor=white"></a>
  <a href="eslint.config.js"><img alt="Linted with ESLint 9" src="https://img.shields.io/badge/ESLint-9-4B32C3?logo=eslint&logoColor=white"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/github/license/Bitxo92/web_portfolio?color=a855f7"></a>
  <a href="https://github.com/Bitxo92/web_portfolio/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/Bitxo92/web_portfolio?color=22d3ee"></a>
</p>

<p align="center">
  <img src="screenshots/desktop-hero.webp" alt="Hero section: neon 'Hi, I'm Alejandro Patiño' lettering, a typing role line and a neon-ringed portrait over a synthwave grid" width="100%">
</p>

## Highlights

- **Neon Dusk design.** Neon-tube titles in Tilt Neon and a Neonderthaw script greeting, terminal labels in VT323, and copy in Space Grotesk, over a night sky built from CSS: aurora glows, a starfield and a perspective grid floor. There are no canvas or particle effects, so scrolling stays smooth.
- **Interactive Tech Stack.** A 20-key backlit keyboard drawn with CSS 3D transforms. Press or tap a key, or move between keys with the arrow keys, and the monitor beside it types `cat <tech>.md` and prints what the technology is and what it does for a client.
- **One screen per section.** Every section is sized to the viewport (`svh` units plus container queries) and scales down for short laptop windows, so nothing is cut off between sections.
- **Phone, tablet and desktop layouts** taken from the Figma design, not just a squeezed desktop page.
- **Considered motion.** Scroll reveals with Motion, a typed role line in the hero and the terminal typing on the monitor. With reduced motion turned on, content appears without movement.
- **Accessible by default.** Semantic landmarks, a skip link, roving-tabindex keyboard navigation on the keycaps, a polite live region that announces each technology once, visible focus rings, and themed text selection and scrollbars.
- **Installable.** A web app manifest and icons let visitors add the site to their home screen and open it without the browser bar.
- **Lean assets.** Self-hosted fonts and WebP images.

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="screenshots/desktop-about.webp" alt="About section: headline, story, Contact and Download CV buttons, and three service cards"></td>
    <td width="50%"><img src="screenshots/desktop-tech-stack.webp" alt="Tech Stack section: a terminal monitor showing FastAPI next to the 3D backlit keyboard"></td>
  </tr>
  <tr>
    <td align="center"><b>About</b></td>
    <td align="center"><b>Tech Stack</b>: press a key and the monitor types its entry</td>
  </tr>
  <tr>
    <td width="50%"><img src="screenshots/desktop-contact.webp" alt="Let's Connect section: illustration with neon email, LinkedIn and GitHub buttons above the synthwave floor"></td>
    <td width="50%" valign="top">
      <p align="center">
        <img src="screenshots/mobile-hero.webp" alt="Hero on a phone" width="31%">
        <img src="screenshots/mobile-tech-stack.webp" alt="Tech Stack on a phone" width="31%">
        <img src="screenshots/mobile-contact.webp" alt="Let's Connect on a phone" width="31%">
      </p>
    </td>
  </tr>
  <tr>
    <td align="center"><b>Let's Connect</b></td>
    <td align="center"><b>On a phone</b></td>
  </tr>
</table>

## Tech stack

| Area | Tools |
| --- | --- |
| UI | [React 19](https://react.dev), [React Router 7](https://reactrouter.com) |
| Build | [Vite 7](https://vite.dev) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) with design tokens and glow utilities in `src/styles/tokens.css` |
| Motion | [Motion](https://motion.dev) for scroll reveals, [Typed.js](https://github.com/mattboldt/typed.js) for the hero role line, a small hook for the terminal typing |
| Icons | [Lucide](https://lucide.dev) plus the technology logos in `src/assets/tech` |
| Quality | [ESLint 9](https://eslint.org) with the React Hooks and React Refresh plugins |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 20.19 or newer (Vite 7 requires 20.19+ or 22.12+)
- npm

### Run it locally

```bash
git clone https://github.com/Bitxo92/web_portfolio.git
cd web_portfolio
npm install
npm run dev
```

The dev server runs at <http://localhost:5173>.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint over the project |

## Project structure

The code is organised by feature: each section of the page owns its components, hooks and content, and anything used by more than one feature lives in `shared/`.

```
src/
├── app/               App shell: router and Motion setup
├── pages/             HomePage and NotFoundPage
├── features/          One folder per section (components/, hooks/, *.data.js)
│   ├── navigation/    Floating glass nav, mobile menu, active-section tracking
│   ├── hero/          Greeting, neon name, typed role, portrait ring
│   ├── about/         Story, CV download, service cards
│   ├── tech-stack/    3D keyboard, terminal monitor, typing hook
│   ├── contact/       Illustration and contact channels
│   └── footer/
├── shared/
│   ├── config/        site.js: name, email, social links, CV path
│   ├── layout/        Container and the sky (Aurora, Starfield, SynthwaveGrid)
│   ├── ui/            Neon buttons, section headings, icons, Reveal
│   ├── hooks/
│   └── lib/
├── styles/            tokens.css (colours, glows) and fonts.css
└── assets/            Images and SVG layers
public/                Fonts, icons, web app manifest, CV
screenshots/           Images used in this README
```

## Make it yours

The content lives in a few data files, so most changes don't touch any components:

| To change | Edit |
| --- | --- |
| Name, email, social links, CV path | `src/shared/config/site.js` |
| Hero greeting, description and typed roles | `src/features/hero/hero.data.js` |
| About text and service cards | `src/features/about/about.data.js` |
| Keyboard keys and what the monitor prints for each | `src/features/tech-stack/techStack.data.js` |
| Contact heading and text | `src/features/contact/contact.data.js` |
| Colours and glow recipes | `src/styles/tokens.css` |
| CV, app icons and install name | `public/` (`manifest.webmanifest`, `icons/`) |

The design system is documented in [DESIGN.md](DESIGN.md), and the goals and audience behind it in [PRODUCT.md](PRODUCT.md).

## Contributing

Issues and pull requests are welcome.

## License

Released under the [MIT License](LICENSE).

## Contact

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/alejandro-m-pati%C3%B1o-garcia-41b000309/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Bitxo92)
[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:alexpatino1992@gmail.com)
