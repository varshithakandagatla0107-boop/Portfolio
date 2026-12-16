# design.md — Visual Design System for Varshitha's Portfolio

> A dark, editorial, slightly futuristic personal brand. Think *design-magazine meets developer terminal*, not SaaS dashboard.

---

## 1. Design principles

1. **Editorial confidence.** Oversized type, generous whitespace, strong hierarchy.
2. **Yellow means action.** `#FFD93D` is reserved for primary actions, key highlights and active states.
3. **Pink is a whisper.** `#FF4E9E` appears in small labels, thin accents, decorative details and occasional hover states. Never as a large fill.
4. **Technical texture.** DM Mono labels, section numbers (`01 / About`), metadata and thin borders give a developer-oriented feel.
5. **Quiet motion.** Animation clarifies and delights. It never blocks content.
6. **Honest content.** No fake stats, testimonials, stock photos or skill percentages.

---

## 2. Colour tokens

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#09090D` | Page background |
| `--bg-alt` | `#111117` | Alternate section backgrounds, nav (with blur) |
| `--card` | `#191920` | Cards, panels, modals |
| `--accent` | `#FFD93D` | Primary buttons, highlights, active nav, focus ring |
| `--accent-2` | `#FF4E9E` | Labels, small icons, decorative lines, selective hover |
| `--text` | `#F4F1ED` | Headings and body text |
| `--text-muted` | `#9B99A6` | Secondary text, captions, metadata |
| `--border` | `#292832` | Dividers and card borders |

### Derived tokens (use sparingly)
```css
--accent-soft: rgba(255, 217, 61, 0.10);   /* tinted chips / hover wash */
--accent-2-soft: rgba(255, 78, 158, 0.10);
--border-strong: #3a3947;                   /* hover border */
--on-accent: #09090D;                       /* text on yellow */
```

### Colour rules
- Text on yellow buttons is `--on-accent` (#09090D) for high contrast.
- Body text uses `--text` on `--bg`/`--bg-alt`/`--card`; `--text-muted` is only for secondary information at 14px or above.
- Pink text only at 12px+ in uppercase mono labels or for large/decorative use. Do not use pink for long body copy or essential information.
- No bright or white backgrounds. No rainbow gradients.
- Gradients are limited to subtle radial washes (yellow or pink at under 8% opacity) behind the hero, plus a hairline gradient on borders.
- Verify all text/background pairs meet WCAG AA contrast (4.5:1 body, 3:1 large text) and fix any that don't.

---

## 3. Typography

| Role | Font | Notes |
|---|---|---|
| Headings and body | **Manrope** (alt: Plus Jakarta Sans) | Weights 400, 500, 600, 700, 800 |
| Labels, metadata, section numbers, code-like text | **DM Mono** | Weights 400, 500 |

**Loading:** Self-host through `@fontsource-variable/manrope` and `@fontsource/dm-mono` (or `@fontsource` equivalents). Use `font-display: swap`. Include only the weights actually used. Provide fallbacks:

```css
--font-sans: "Manrope Variable", "Manrope", system-ui, -apple-system, "Segoe UI", sans-serif;
--font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
```

### Type scale (fluid)
```css
--fs-display: clamp(3rem, 9vw + 0.5rem, 8rem);    /* hero name */
--fs-h1:      clamp(2.5rem, 5vw + 1rem, 5rem);    /* section titles */
--fs-h2:      clamp(1.75rem, 2.5vw + 1rem, 3rem); /* card/feature titles */
--fs-h3:      clamp(1.25rem, 1vw + 1rem, 1.5rem);
--fs-body:    clamp(1rem, 0.2vw + 0.95rem, 1.125rem);
--fs-small:   0.875rem;
--fs-mono:    0.75rem;                            /* uppercase, letter-spacing: 0.12em */
```

- Display/H1: weight 800, line-height 0.95–1.05, letter-spacing −0.03em.
- Body: weight 400–500, line-height 1.65, max line length 65ch.
- Mono labels: uppercase, letter-spacing 0.12em, colour `--accent-2` or `--text-muted`.
- Section header pattern: `01 — ABOUT` in DM Mono (pink number, muted label) above an oversized heading.

---

## 4. Spacing, shape and elevation

- 8px base grid: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`.
- Section vertical padding: `clamp(5rem, 10vw, 9rem)`.
- Container: max-width `1200px`, horizontal padding `clamp(1.25rem, 4vw, 3rem)`.
- Radius: cards `20px`, buttons `999px` (pill) or `12px`, chips `999px`.
- Borders: `1px solid var(--border)`. Prefer borders over shadows.
- Elevation: almost flat. If a shadow is used, keep it subtle (`0 20px 40px -20px rgba(0,0,0,.6)`). **No neon glows.**
- Optional subtle grain or dot-grid background texture at under 4% opacity (CSS only, no image downloads).

---

## 5. Layout, section by section

### 5.1 Navigation
- Sticky, minimal, translucent `--bg` with `backdrop-filter: blur(12px)` and a bottom hairline border that appears after scrolling.
- Left: monogram logo **KV** in Manrope 800 with a small yellow dot, linking to the top.
- Centre or right: links (About, Skills, Projects, Experience, Achievements, Contact) in DM Mono, uppercase, small.
- **Animated active indicator:** a thin yellow underline or dot that slides between links based on the section in view (IntersectionObserver).
- Right: primary CTA "Contact" (yellow pill) or resume link if available.
- **Mobile:** hamburger toggles a full-screen overlay menu with large links, focus trap, `Esc` to close, body scroll lock and `aria-expanded` state.
- Smooth scrolling with `scroll-margin-top` offsets so headings aren't hidden behind the nav.
- Include a visible "Skip to content" link.

### 5.2 Hero
- Layout: asymmetric two-column on desktop (text about 60%, visual about 40%); stacked on mobile with the text first.
- Mono eyebrow: `HYDERABAD, INDIA`, plus a small pink status label such as `AI & ML × DEV × DESIGN`.
- normal size name "Kandagatla **Varshitha**" (display size). "Varshitha" may have a yellow underline or highlight.
- Sub-headline and supporting line from `varshitha.md`.
- CTAs: **View my work** (yellow, filled) and **Get in touch** (outlined). Resume link as a text button.
- Social links: icon buttons (Mail, LinkedIn, GitHub) using placeholders; unfilled ones render disabled with a tooltip "Link coming soon" (see prompt rules).
- **Profile photo (primary visual):** Varshitha's real photo at `/images/varshitha.jpg`, shown in a rounded frame (large radius or arch top) with a thin offset yellow outline and a small pink mono tag such as `AI & ML × DEV × DESIGN`. Keep the photo natural: at most a very subtle warm tone, no heavy filters, duotone or glow. Behind the frame, place a faint node-and-edge network motif and a dot-grid built with CSS/SVG (a quiet nod to AI/ML and design). Use `object-fit: cover`, explicit `width`/`height` to avoid layout shift, `loading="eager"` and `fetchpriority="high"` (it is the LCP image), a responsive `srcset` if multiple sizes exist, and the alt text from `varshitha.md`.
- **Photo fallback:** if the image file is missing or fails to load, show the abstract "KV" monogram composition in the same frame instead, so the layout never breaks.
- **Tone of the hero:** add a small greeting "Hi, I'm" in DM Mono above the name to feel personal, not corporate.
- A scroll cue ("Scroll") in DM Mono at the bottom.

### 5.3 About
- Two-column: large pull-quote or statement on the left; paragraphs on the right.
- Info strip (bento mini-cards): Education, CGPA 9.4 (as a highlighted academic card), Location, Currently (LogicVeda UI/UX internship).
- Interests as chips with Lucide icons.

### 5.4 Skills
- **Bento grid** with three honest categories: *Hands-on experience*, *Foundations*, *Design practice*, plus a *Currently learning* tile.
- Each tile has a mono label, a Lucide icon and skill chips.
- **No proficiency bars, percentages or "expert" tags.**
- Tiles vary in size (2×1, 1×1, 1×2) on desktop; collapse to a single column on mobile.

### 5.5 Projects
- Large cards, one per featured project, in an editorial alternating layout or a stacked list with oversized index numbers (`01`, `02`...).
- Card content: title, one-line summary, **Problem**, **Solution**, **Key features** (only those in `varshitha.md`), **Tech chips**, status/context tag (e.g. "Hackathon concept", "Concept"), and links only if real.
- **Expandable details:** an accessible disclosure (button with `aria-expanded`/`aria-controls`) that reveals Problem/Solution/Features. The summary stays visible.
- Placeholder links render as muted disabled chips such as "Demo — coming soon", not as links.
- Visual per card: an abstract generated SVG or CSS composition unique to each project (a network graph for CyberTrack, a score gauge motif for CampusRecruit, a layered-notes motif for intelliStudy). No fake screenshots or mock UIs presented as the real product.
- Skillentrix React projects: a compact grouped row titled "Frontend practice with React".

### 5.6 Experience
- Vertical timeline with a thin `--border` line and node markers; the active/in-progress node pulses gently in yellow (disabled under reduced motion).
- Entries: **LogicVeda Technologies, UI/UX Design Intern** (In progress, Remote, 5 Dec 2026 – 5 Mar 2027, CareLine Phase 1 summary) and **Skillentrix Technologies, Web Development Intern** (Completed, 5 May – 5 Aug 2026, React projects).
- Most recent first. Status badges: "In progress" (yellow outline), "Completed" (muted).
- No claimed outcomes beyond `varshitha.md`.

### 5.7 Achievements
- Cards or a numbered list: **SIH Internal Hackathon selection**, **VISTERA 36-Hour National Hackathon (Round 4 of 5)**, **9.4 CGPA**, **Completed Skillentrix internship**.
- Treatment: large mono numeral or icon, short title, one-line context. Numbers shown must come only from `varshitha.md`.

### 5.8 Education
- A compact, elegant block: degree, institution, CGPA, years (placeholder until supplied).

### 5.9 Languages and interests
- Languages: pill list with a plain-text level (Good / Basic / Currently learning). No bars.
- Interests: icon chips (Photography, Filmmaking, Dance, Research and problem solving, etc.).

### 5.10 Contact (and footer)
- Large closing statement in display type: "Let's build something thoughtful."
- Email, LinkedIn and GitHub as large link rows with arrow icons (placeholders handled as in the prompt).
- Optional `mailto:` button only when a real email is configured. **Do not build a contact form that pretends to send mail without a backend.** If a form is added, use a service (e.g. Formspree) configured via environment variable and show a clear disabled state otherwise.
- Footer: © year Kandagatla Varshitha, back-to-top link, small mono note.

---

## 6. Components

| Component | Spec |
|---|---|
| **Button (primary)** | Yellow fill, `--on-accent` text, 600 weight, pill, 14px 24px padding; hover: slight lift (−2px) and arrow nudge |
| **Button (secondary)** | Transparent, 1px `--border-strong`, `--text`; hover: border → yellow |
| **Card** | `--card` bg, 1px `--border`, radius 20px; hover: border lightens, translateY(−4px), optional faint yellow/pink radial wash following the pointer |
| **Chip** | Mono 12px, 1px border, radius 999px, padding 6px 12px |
| **Section label** | `01 — ABOUT` DM Mono; number pink, label muted |
| **Icon** | Lucide, stroke 1.5, size 20–24, `currentColor` |
| **Link** | Underline on hover animated from left; yellow for emphasis |
| **Badge** | Small mono pill for status (In progress / Completed / Concept) |
| **Disabled placeholder link** | Muted text, `aria-disabled="true"`, tooltip/label "Coming soon", no navigation |

**Focus state:** 2px yellow outline with a 3px offset on every interactive element. Never remove outlines without a replacement.

---

## 7. Motion and interaction

- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)`. **Duration:** 200–300ms micro, 500–800ms reveals.
- **Scroll reveals:** fade-up (opacity 0→1, translateY 24px→0) via IntersectionObserver, with staggered children (60–100ms). Animate once.
- **Hero load:** staggered headline word/line reveal.
- **Nav indicator:** slides smoothly between active links.
- **Card hover:** lift, border change, subtle wash.
- **Buttons:** arrow icon nudges on hover; pressed state scales to 0.98.
- **Timeline:** line draws as it enters the viewport.
- **Smooth scrolling:** `scroll-behavior: smooth` (disabled under reduced motion).
- **Custom cursor:** **Not included by default.** It adds little usability and harms touch and accessibility. Only consider a tiny, optional hover-follower on project cards (pointer: fine devices only).
- **Reduced motion:** wrap all animation in `@media (prefers-reduced-motion: no-preference)`; under `reduce`, show content immediately with no transforms, no looping or pulsing, and no smooth scrolling.
- **Don't use:** 3D scenes, heavy parallax, particle systems, glitch effects, or excessive glow.

---

## 8. Responsive behaviour

| Breakpoint | Width | Guidance |
|---|---|---|
| Mobile | < 640px | Single column; hamburger nav; hero text first; bento → stacked; tap targets ≥ 44px |
| Tablet | 640–1023px | Two-column grids where useful; hero may stack; timeline remains vertical |
| Laptop | 1024–1439px | Full layout, 12-column grid |
| Desktop | ≥ 1440px | Container capped at 1200px; larger display type; more whitespace |

- Mobile-first CSS. Use `clamp()` and CSS grid.
- No horizontal scroll at any width (test 320px minimum).
- Use `100dvh` rather than `100vh` for full-height sections.
- Respect safe-area insets for the mobile menu.

---

## 9. Accessibility

- Semantic landmarks: `header`, `nav`, `main`, `section[aria-labelledby]`, `footer`. One `h1`.
- WCAG AA contrast minimum; keyboard-navigable everything; visible focus.
- Mobile menu: focus trap, `Esc` to close, `aria-expanded`, `aria-controls`.
- Disclosures and tabs use correct ARIA patterns.
- Decorative SVGs: `aria-hidden="true"`. Meaningful graphics have text alternatives.
- Do not convey information through colour alone.
- Support `prefers-reduced-motion` and zoom to 200% without loss of content.

## 10. Performance

- Self-hosted fonts (limited weights), CSS/SVG visuals instead of image downloads, lazy-loaded non-critical code.
- Keep dependencies lean (React, a lightweight animation approach or CSS/IntersectionObserver, Lucide with named imports only).
- Target Lighthouse 90+ in Performance, Accessibility, Best Practices and SEO.
- Avoid layout shift: reserve space for fonts and visuals.

## 11. Design restrictions (hard rules)

- ❌ No generic portfolio template look or SaaS-dashboard styling
- ❌ No overly bright backgrounds or excessive gradients
- ❌ No excessive glow effects
- ❌ No unnecessary 3D animation
- ❌ No random stock photographs (only Varshitha's own photo is used)
- ❌ No fake testimonials
- ❌ No invented statistics or skill percentages
- ❌ No cluttered layouts
- ✅ Accessibility and performance are requirements, not extras

## 12. CSS starter tokens

```css
:root {
  --bg: #09090D;
  --bg-alt: #111117;
  --card: #191920;
  --accent: #FFD93D;
  --accent-2: #FF4E9E;
  --text: #F4F1ED;
  --text-muted: #9B99A6;
  --border: #292832;
  --border-strong: #3a3947;
  --on-accent: #09090D;
  --radius-card: 20px;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  color-scheme: dark;
}
```