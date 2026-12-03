# Personal Portfolio Website — M1 Student Portfolio

A clean, responsive, Apple-inspired editorial university-student portfolio built with **React + Vite + JavaScript + CSS + SVG**, prepared for static publishing via **Antigravity → GitHub → Netlify**.

> **Recovery Note:** Restored from `portfolio_latest_available_source_2026-11-30.zip` and completed through M1 with all 12 public sections, 10-field project details, reusable file previews/downloads, and dev-only admin preparation. See [RECOVERY_REPORT.md](./RECOVERY_REPORT.md) and [PROJECT_STATUS.md](./PROJECT_STATUS.md).

---

## 1. Project Structure

```text
portfolio/
├── .gitignore
├── index.html                  # SEO metadata, Open Graph, theme/lang pre-init
├── netlify.toml                # Netlify build ("npm run build"), publish ("dist"), headers & SPA redirect
├── package.json                # React 18 + Vite 5
├── vite.config.js              # Static build output to dist/
├── README.md
├── PROJECT_STATUS.md
├── QA_CHECKLIST.md
├── RECOVERY_REPORT.md
├── ROADMAP_M2_M7.md
├── public/
│   ├── favicon.svg
│   └── downloads/              # Starter downloadable templates
│       ├── m1-portfolio-overview.md
│       ├── m2-dataset-proposal-template.csv
│       └── m3-research-brief-template.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── admin/
    │   └── ResourceManagerDraft.jsx  # Dev-only (?admin=1) local draft UI (excluded from prod build)
    ├── data/
    │   ├── siteConfig.js             # Student placeholder profile, links, nav sections, audio path
    │   ├── translations.js           # Complete EN / KO UI dictionary
    │   ├── portfolioData.js          # Projects, Research, Activities, Skills, Achievements, Journal, Motion, Gallery
    │   └── resourceCatalog.js        # Public/private file schema & format capability matrix
    ├── hooks/
    │   ├── useTheme.js               # Light / Dark mode + localStorage
    │   ├── useLanguage.js            # EN / KO toggle + <html lang> + document.title
    │   ├── useAmbientMusic.js        # Music ON by default + autoplay fallback + Web Audio pad
    │   └── useScrollSpy.js           # Active section highlighting (including page bottom)
    ├── styles/
    │   ├── tokens.css                # White / deep navy / gray / cyan-blue design tokens
    │   ├── global.css                # Reset, accessibility, skip link, button primitives
    │   └── sections.css              # Responsive layouts for all 12 sections + modals
    ├── integrations/
    │   ├── M2_M7_INTEGRATION.md
    │   └── storageBoundary.js        # Future Supabase Storage + Auth contract (no keys)
    └── components/
        ├── Icons.jsx
        ├── PlaceholderArt.jsx
        ├── FileResourceCard.jsx      # Reusable file card (icon, metadata, preview/download)
        ├── FilePreviewModal.jsx      # In-browser preview (MD/CSV/Notebook/PDF/Image/Video/Audio)
        ├── Header.jsx                # Primary nav + desktop More dropdown + mobile drawer
        ├── Hero.jsx                  # Home
        ├── About.jsx                 # About Me + M1–M7 roadmap
        ├── Projects.jsx              # Projects + category filter
        ├── ProjectModal.jsx          # 10-field project details + gallery + linked resources
        ├── Research.jsx              # Research framework + linked templates
        ├── Activities.jsx            # University & extracurricular activities (editable placeholders)
        ├── Skills.jsx                # Technical & academic skills
        ├── Achievements.jsx          # Honors & certificates (placeholder slots only)
        ├── MotionSection.jsx         # Motion reels & media-pending states
        ├── Gallery.jsx               # Editorial gallery + filter + plate inspector modal
        ├── Archive.jsx               # Search, folder/category filter, sort + M6 ebook hub
        ├── Journal.jsx               # Blog / Study Journal + full entry reader modal
        ├── Contact.jsx               # Copy email + mailto + guarded placeholder links
        └── Footer.jsx
```

---

## 2. Running Locally

Requires **Node.js 18+** (Node 20 LTS recommended) and `npm`.

```bash
cd portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

To inspect the local-only Admin metadata/upload draft tool in development mode (never included in `npm run build` production output):
`http://localhost:5173/?admin=1`

---

## 3. Building & Local Production Preview

```bash
cd portfolio
npm run build
npm run preview
```

- **Build command:** `npm run build`
- **Publish directory:** `dist`

---

## 4. Publishing via GitHub & Netlify

### Step 1 — Push to GitHub
1. Ensure you do **not** commit `node_modules/` or `dist/` (already ignored in `.gitignore`).
2. Initialize/push your repository containing `portfolio/` (or with `portfolio/` at the repo root) to GitHub.

### Step 2 — Deploy on Netlify
`portfolio/netlify.toml` is preconfigured:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

- **If your GitHub repository root is `Antigravity/` (containing `portfolio/`):**
  - **Base directory:** `portfolio`
  - **Build command:** `npm run build`
  - **Publish directory:** `dist` (Netlify resolves `dist` inside the `portfolio` base directory)
- **If `portfolio/` itself is the GitHub repository root:**
  - **Base directory:** *(leave empty)*
  - **Build command:** `npm run build`
  - **Publish directory:** `dist`
- Direct URL access and page refreshes are handled by the `/* -> /index.html` status `200` redirect in `netlify.toml`.

---

## 5. Customizing Placeholders Before M7 Launch

- **Student identity, affiliation & external links:** Edit `src/data/siteConfig.js`.
- **Projects, research, activities, skills, achievements, journal, motion & gallery:** Edit `src/data/portfolioData.js` and `src/data/translations.js`.
- **Public & private downloadable resources:** Edit `src/data/resourceCatalog.js` (only items with `visibility: 'public'` appear publicly).
- **Optional background audio file:** Place an `.mp3`/`.ogg` file in `public/audio/` and set `backgroundAudioSrc: '/audio/your-file.mp3'` in `src/data/siteConfig.js`.
