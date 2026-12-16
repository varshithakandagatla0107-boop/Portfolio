# Kandagatla Varshitha — Personal Portfolio

A single-page, accessible personal portfolio website for **Kandagatla Varshitha**, built with **React** and **Vite**. All content is sourced strictly from `docs/varshitha.md` and styled using the dark editorial design system in `docs/design.md`.

---

## Tech Stack & Dependencies

- **React (`react`, `react-dom`)**: Component architecture with accessible disclosure, focus management, and semantic landmarks.
- **Vite (`vite`, `@vitejs/plugin-react`)**: Fast dev server, ES2020 production bundling, and CSS code splitting.
- **Lucide Icons (`lucide-react`)**: Crisp 1.5–1.75 stroke UI icons via named imports only (tree-shaken).
- **Self-hosted Fonts (`@fontsource-variable/manrope`, `@fontsource/dm-mono`)**: Zero external Google Fonts network requests, bundled locally with `font-display: swap`.
- **Plain CSS with Design Tokens**: Custom properties in `src/styles/tokens.css`, fluid `clamp()` typography, CSS Grid bento/timeline layouts, and `IntersectionObserver` scroll reveals with full `prefers-reduced-motion` support.

> Every dependency in `package.json` is directly used by the build, typography, iconography, or linting setup.

---

## Local Development

```bash
npm install
npm run dev
```

Build and preview production output:

```bash
npm run build
npm run preview
```

Lint and check unfilled placeholders:

```bash
npm run lint
npm run check:placeholders
```

---

## Filling In Placeholders

Contact details (email, LinkedIn, GitHub, resume), education years (`2025 – 2029`), and the profile photo (`/images/varshitha.jpg`) are already populated. Remaining placeholders are marked with `[PLACEHOLDER: ...]`:

1. **Project links (`src/data/links.js`):**
   - `projects.*`: replace each demo and GitHub repo placeholder as projects become public.
2. **SEO canonical & sitemap (`index.html`, `public/robots.txt`, `public/sitemap.xml`, `src/data/links.js`):**
   - Replace `[PLACEHOLDER: site URL]` with your deployed `https://...` domain.

Run `npm run check:placeholders` at any time to see what still needs filling in.

---

## Deployment

### Vercel
1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Framework preset: **Vite** (`npm run build`, output directory: `dist`).
4. Deploy. Update `[PLACEHOLDER: site URL]` with your assigned domain afterward.

### Netlify
1. Push this repository to GitHub.
2. Create a new site from Git in [Netlify](https://www.netlify.com).
3. Build command: `npm run build` · Publish directory: `dist`.
4. Deploy.

### GitHub Pages
1. In `vite.config.js`, set `base` to your repository name:
   ```js
   base: '/your-repo-name/',
   ```
   *(If deploying to `<username>.github.io`, keep `base: '/'`.)*
2. Run `npm run build` and publish `dist/` via the `gh-pages` branch or GitHub Actions (`actions/deploy-pages`).

### Environment Variables
No environment variables are required. (No unbacked contact form is shipped.)

---

## Items to Confirm (Owner Checklist)

1. **Official LogicVeda internship role title:** `docs/varshitha.md` notes a discrepancy between offer documentation ("Web Developer") and your actual role ("UI/UX Design"). The website displays **UI/UX Design Intern**; confirm your official documentation before sharing publicly on resumes or LinkedIn.
2. **Resume sharing permissions:** Confirm the Google Drive resume link is set to "Anyone with the link can view".
3. **CareLine confidentiality:** Confirm that naming **CareLine** and its Phase 1 research focus complies with LogicVeda's internship confidentiality terms.
4. **Project URLs & Certificates:** Add any public project demo/GitHub URLs in `src/data/links.js`, and share verified certificate names/issuers if you'd like them added to Achievements.
5. **Contact statement wording:** Confirm you are comfortable publicly stating `"I'm open to internships, collaborations and good conversations about AI, frontend development and design."`

---

## Folder Structure & Adding a Project

```text
├─ docs/                 Source-of-truth content (varshitha.md) and design spec (design.md)
├─ public/               Favicon, OG image, robots.txt, sitemap.xml
├─ scripts/              Placeholder verification script (check-placeholders.js)
├─ src/
│  ├─ components/
│  │  ├─ layout/         Navbar, MobileMenu, Footer, SkipLink, Section, SectionHeader
│  │  ├─ sections/       All page sections (Hero through Contact)
│  │  ├─ ui/             Button, Card, Chip, Badge, IconLink, PlaceholderLink, Disclosure, Reveal
│  │  └─ visuals/        HeroGraphic, NetworkMotif, ProjectArt
│  ├─ data/              All portfolio content and links.js
│  ├─ hooks/             useActiveSection, useReveal, useScrollPosition, useMediaQuery, useReducedMotion
│  ├─ styles/            Design tokens, base, typography, utilities, animations
│  └─ utils/             isPlaceholder.js, cx.js
```

To add a new featured project:
1. Add its demo/GitHub URLs (or `[PLACEHOLDER: ...]` strings) under `LINKS.projects` in `src/data/links.js`.
2. Append a project object to `FEATURED_PROJECTS` in `src/data/projects.js` with `index`, `title`, `subtitle`, `badge`, `visualType` (`'network' | 'gauge' | 'layers'`), `summary`, `tech`, and `links`.
