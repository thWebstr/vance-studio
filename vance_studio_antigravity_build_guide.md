# VANCE STUDIO — Antigravity Build Specification

> **Purpose:** Flagship hypothetical interior architecture showcase created by **Raventech Studio** to demonstrate quiet luxury, warmth, exclusivity, and tactile web craftsmanship to prospective interior design founders in the Netherlands and Europe.
> **Target Stack:** Semantic HTML5, Modern CSS3 (Custom Properties, Grid, Flexbox), Vanilla JavaScript (ES6+). Zero heavy frameworks. Optimized for instant deployment on **Vercel**.

---

## 1. Visual Identity & Design System

### Color Palette (Quiet Luxury — Burgundy, Cream & Espresso)
Define these exact CSS custom properties on `:root`:

```css
:root {
  /* Core Surfaces */
  --bg-cream: #F6F2EA;          /* Primary canvas background */
  --bg-stone: #ECE6DB;          /* Subtle surface shift / secondary bands */
  --bg-burgundy: #4B1C23;       /* Signature accent / feature bands / footer */

  /* Typography & Borders */
  --text-espresso: #231F1D;     /* Primary body copy (softer than #000) */
  --text-muted: #665E59;        /* Metadata, captions, secondary labels */
  --text-cream: #F6F2EA;        /* Text on burgundy backgrounds */
  --accent-burgundy: #4B1C23;   /* Display headlines, active states, monogram */
  --accent-brass: #A68966;      /* Micro-accents: hairline rules, indices (01, 02) */
  --border-subtle: rgba(35, 31, 29, 0.12);
  --border-light: rgba(246, 242, 234, 0.2);

  /* Layout & Spacing */
  --container-max: 1440px;
  --gutter: clamp(1.25rem, 4vw, 4rem);
  --section-pad: clamp(4.5rem, 10vw, 9rem);
  --radius-sm: 2px;
  --radius-md: 4px;

  /* Transitions */
  --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
  --transition-slow: 0.8s var(--ease-editorial);
  --transition-fast: 0.35s var(--ease-editorial);
}
```

### Typography (Big, Bold & Rounded — Olline-Inspired)
Load Google Fonts pairing a voluptuous, bold, rounded display serif with a crisp architectural sans-serif:
- **Display / Headings (Olline vibe):** `Fraunces` (soft, optical-size, high-contrast rounded serif at weights `600–800`) or `Recia` / `Shrikhand`-free rounded editorial serif. **Fallback:** `Georgia, serif`.
  - *Styling rule:* Tight tracking (`-0.025em` to `-0.03em`), snug line height (`0.95` to `1.08`), generous scale (`clamp(2.8rem, 7vw, 6.2rem)` for Hero H1).
- **Body / UI / Metadata:** `Plus Jakarta Sans` (weights `300, 400, 500`).
  - *Styling rule:* Clean readability (`1rem` to `1.0625rem`, line height `1.65`), subtle uppercase tracking (`0.14em`) for nav links, project numbers, and metadata tags.

---

## 2. File & Folder Structure

Keep the codebase clean, modular, and zero-build for Vercel:

```text
/vance-studio
├── index.html               # Home — Emotional hook & curated overview
├── projects.html            # Portfolio Index — Asymmetric gallery with JS filters
├── project-detail.html      # Reusable Case Study template (populated via URL param or dedicated static HTML)
├── studio.html              # About, Philosophy & 4-Stage Turnkey Process
├── contact.html             # Private Consultation split layout & inquiry form
├── assets/
│   ├── css/
│   │   └── styles.css       # Single cohesive stylesheet with design tokens
│   ├── js/
│   │   └── main.js          # Scroll reveals, header transition, filtering, form UX
│   └── images/
│       ├── vance-logo.jpg   # VS Monogram & Wordmark (burgundy on cream)
│       ├── herengracht.jpg  # Project 01: Amsterdam Canal House
│       ├── kustlijn.jpg     # Project 02: Noordwijk Coastal Retreat
│       └── atelier-oost.jpg # Project 03: Rotterdam Boutique Studio
└── vercel.json              # Optional clean URLs config
```

---

## 3. Global UI Components

### Navigation Bar (`<header>`)
- **Behavior:** Fixed at top, `height: 84px`. Transparent over the Hero with light/cream text; transitions smoothly on scroll (`> 60px`) to solid `--bg-cream` with subtle `1px solid var(--border-subtle)` bottom border and espresso/burgundy text.
- **Left:** **VS Monogram** or crisp `VANCE` rounded serif wordmark linking to `index.html`.
- **Right (Desktop):** Minimal links (`Projects`, `Studio`, `Contact`) — uppercase, `0.78rem`, tracked `0.14em`, with a thin animated brass/burgundy underline on hover.
- **Mobile:** Minimal two-line hamburger icon opening a full-screen deep burgundy (`#4B1C23`) menu overlay with large cream serif links.

### Footer (`<footer>`)
- **Background:** Deep Burgundy (`#4B1C23`) with Warm Cream (`#F6F2EA`) typography.
- **Top Row:** Oversized editorial invite: *"Begin a private conversation"* linking to `contact.html`.
- **Middle Row:** 3 columns — Studio address (*Herengracht, Amsterdam — By Appointment Only*), Direct contact (`hello@vancestudio.nl`, `+31 20 000 0000`), Quick links.
- **Bottom Bar:** Subtle attribution note: `© 2026 Vance Studio — A conceptual interior architecture showcase by Raventech Studio.`

---

## 4. Page-by-Page Flow & Content Blueprint

### Page 1: `index.html` (Home)
1. **Hero Section (Full-Viewport `100svh`)**
   - Full-bleed atmospheric interior image (`herengracht.jpg`) with subtle dark espresso gradient scrim (`rgba(35,31,29,0.28)`) for legibility.
   - Subtle CSS slow zoom (`scale(1.06) -> scale(1)` on load).
   - Center-bottom / left-aligned headline: ***"Quietly Sculpted Spaces."*** in large rounded serif.
   - Minimal single CTA link: `Explore Selected Works →` (`projects.html`).
2. **Philosophy Statement**
   - Generous cream padding (`--section-pad`).
   - Micro-label in muted brass: `01 — PHILOSOPHY`.
   - Large editorial statement: *"We design residences and private salons rooted in tactility, warmth, and enduring calm—where architecture whispers and materials age with grace."*
3. **Selected Works (Asymmetric Editorial Grid)**
   - **01. Herengracht Townhouse** *(Amsterdam — Residential)* — Large landscape feature frame.
   - **02. Villa Kustlijn** *(Noordwijk — Coastal Turnkey)* — Offset right portrait/4:3 frame.
   - **03. Atelier Oost** *(Rotterdam — Hospitality & Studio)* — Offset left wide frame.
   - *Interaction:* Hovering softly scales the image (`1.04`) and reveals a subtle underline on the title. Clicking opens `project-detail.html`.
4. **The Process Teaser (Subtle Stone Band `#ECE6DB`)**
   - 3-column horizontal strip:
     - `I. Concept & Mood` — Spatial storytelling, light studies, emotional direction.
     - `II. Materiality & Architecture` — Smoked oak, limewash, travertine, custom joinery.
     - `III. Turnkey Realization` — Bespoke sourcing, contractor direction, final styling.
5. **Whisper Testimonial**
   - Centered italic serif quote over cream background: *"Every room feels unmistakably ours—calm, deeply warm, and timelessly composed."* — *Private Client, Amsterdam*.

### Page 2: `projects.html` (Portfolio Index)
1. **Minimal Page Header:** Large rounded serif `Selected Works` + brief subtitle.
2. **Text-Only Filter Bar:** `All` · `Residential` · `Coastal` · `Hospitality` with smooth underline indicator and JS fade-out/fade-in filtering (`data-category`).
3. **Alternating Editorial Grid:** Mix of full-width landscape frames and staggered 2-column pairings so the page reads like a luxury print monograph.
4. **Bottom Prompt:** *"Planning a private renovation?"* → link to `contact.html`.

### Page 3: `project-detail.html` (Case Study Template)
Populate dynamically via JS or duplicate cleanly for each of the 3 projects:
1. **Full-Bleed Opening Image** + **Metadata Strip:** `Location` · `Year` · `Scope` · `Area (m²)`.
2. **The Brief & Narrative:** 2-column split pairing the architectural story with a detail crop.
3. **Material Palette Band (Stone background):** 4 clean texture callouts (e.g., *Smoked Oak*, *Cream Limewash*, *Honed Travertine*, *Burgundy Mohair*).
4. **Next Project Transition:** Oversized centered serif link straight into the next project to maintain immersion.

### Page 4: `studio.html` (About & Process)
1. **Split Hero:** Editorial brand monogram/portrait beside the studio manifesto.
2. **Core Values:** Calm execution, tactile permanence, discreet private service.
3. **4-Stage Turnkey Process:** Vertical numbered list (`01 Discovery`, `02 Spatial Design`, `03 Curation & Build`, `04 The Reveal`) with thin hairline separators and scroll-triggered fade-ups.
4. **Minimal FAQ Accordion:** Pure vanilla JS expand/collapse answering high-ticket objections (*Timeline*, *International Commissions*, *Turnkey Scope*).

### Page 5: `contact.html` (Private Consultation)
1. **Split Layout (50/50 on desktop):**
   - **Left:** Warm studio contact details, appointment note (*By appointment only*), email, WhatsApp/phone, and one vertical atmospheric crop (`atelier-oost.jpg`).
   - **Right:** Minimal **border-bottom-only** inquiry form (*Full Name*, *Email*, *Project Type [Select]*, *Location*, *Vision / Notes*).
2. **Submit Feedback:** Pure JS inline confirmation state in deep burgundy serif—no harsh browser alerts.

---

## 5. Motion, Interaction & Polish Rules (Antigravity Directives)

1. **Restraint Over Gimmicks:** Luxury feels slow and confident. Never use bouncy springs or fast slides. Every reveal uses `cubic-bezier(0.22, 1, 0.36, 1)`.
2. **Scroll Reveals:** Use `IntersectionObserver` in `main.js` to add `.is-visible` to sections with `.reveal` (`opacity: 0; transform: translateY(24px);` → `opacity: 1; transform: translateY(0);`).
3. **Image Discipline:** Always set explicit `aspect-ratio` and `object-fit: cover` so images never jump or distort across mobile and desktop.
4. **Mobile First:** Test cleanly down to `375px` width. Ensure the hero H1 never overflows, margins stay generous, and the full-screen burgundy mobile drawer feels intentional.
5. **SEO & Performance:** Include semantic `<title>`, `<meta name="description">`, Open Graph tags, `loading="lazy"` on below-the-fold images, and preconnect links for Google Fonts.

---

## 6. Prompt / Handoff Instruction for Antigravity

> *"Build the Vance Studio website strictly following `VANCE_STUDIO_BUILD.md`. Use semantic HTML, a single cohesive `assets/css/styles.css` with the exact color tokens (`#F6F2EA` cream, `#4B1C23` deep burgundy, `#231F1D` espresso, `#A68966` brass), rounded bold editorial serif typography (`Fraunces`) paired with `Plus Jakarta Sans`, and vanilla JS (`assets/js/main.js`) for scroll reveals, header transition, portfolio filtering, FAQ accordion, and contact form confirmation. Ensure generous whitespace, refined asymmetry, and mobile responsiveness across all 5 pages."*