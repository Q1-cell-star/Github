# Project Status — M1 Student Portfolio

**Stage:** M1 (Public Website & Resource System)  
**Active Project Directory:** `portfolio/`  
**Recovery Baseline:** `portfolio_latest_available_source_2026-11-30.zip` (39 files) — December 2, 2026 workspace files were unavailable in this environment.  
**Pre-Update Backup:** `backups/portfolio_pre_update_2026-12-03_1429.zip`

---

## 1. Status Classification

### Tested and verified (Static Checks Only — No Runtime Available Here)
- Static validation of `package.json`, `vite.config.js`, and `netlify.toml` (`npm run build`, publish `dist`, SPA `/* -> /index.html` redirect).
- Zero missing relative imports across all `.js` and `.jsx` files in `src/`.
- All 12 section anchor IDs (`home`, `about`, `projects`, `research`, `activities`, `skills`, `achievements`, `motion`, `gallery`, `archive`, `journal`, `contact`) verified in `src/components/`.
- All 3 starter download assets verified in `public/downloads/`.
- Security boundary check: zero admin UI or secret keys in public components (`src/components/*.jsx`), and all public resource queries pass through `getPublicResources()`.

### Completed (Source Code & Documentation)
- **Public Sections (12/12):**
  - `Home` (`Hero.jsx`), `About Me` (`About.jsx`), `Projects` (`Projects.jsx` + `ProjectModal.jsx`), `Research` (`Research.jsx`), `Activities` (`Activities.jsx`), `Skills` (`Skills.jsx`), `Achievements` (`Achievements.jsx`), `Motion` (`MotionSection.jsx`), `Gallery` (`Gallery.jsx`), `Archive` (`Archive.jsx`), `Blog / Journal` (`Journal.jsx`), `Contact` (`Contact.jsx`).
- **Complete 10-Field Project Details (`ProjectModal.jsx` + `portfolioData.js`):**
  - Introduction/overview, background & objectives, process & methodology, tools & technologies, personal role & contribution, results (labeled pending/placeholder), linked visual plates, attached public resources, lessons learned, and references/links.
- **Reusable File Resource & Preview System (`FileResourceCard.jsx`, `FilePreviewModal.jsx`, `resourceCatalog.js`):**
  - Displays title, filename, format icon/extension, file size, date, folder, and purpose.
  - Supports in-browser previews for Markdown/text/code, CSV tables, Jupyter notebooks (`.ipynb` cell parser), PDF, images, video, and audio, plus explicit download-required notes for PPT/PPTX, DOC/DOCX, XLS/XLSX, and ZIP.
  - Strictly excludes `visibility: 'private'` items from public pages.
- **Separated Admin Preparation (`src/integrations/storageBoundary.js`, `src/admin/ResourceManagerDraft.jsx`):**
  - Local-only dev preview (`import.meta.env.DEV` + `?admin=1`) clearly labeled as non-persistent browser memory; excluded from production builds (`npm run build`).
- **Bilingual (`KO`/`EN`), Light/Dark Theme, Ambient Web Audio, Responsive Navigation:**
  - Desktop `More` dropdown + full 12-item mobile drawer + `useScrollSpy` bottom-of-page handling + unique SVG gradient IDs via `useId()`.

### Implemented but not verified (Requires Node.js + Browser)
- `npm install` and `npm run build` compilation of `portfolio/dist/`.
- `npm run preview` / `npm run dev` browser verification of all 12 navigation links, modals, file previews (MD/CSV/PDF/notebook), `KO`/`EN` toggle, light/dark toggle, music autoplay/toggle, and `375px` / `768px` / `1280px+` responsive layouts.
- Live GitHub → Netlify deployment on a public `*.netlify.app` URL.

### Blocked (In This Environment)
- **Local runtime build & browser testing:** `node`, `npm`, and `git` are not installed on this Windows machine, preventing execution of `npm install`, `npm run build`, and headless/live browser QA here.

### Planned for a later phase (M2–M7)
- **M2:** Select verified open dataset and replace dataset/research placeholders.
- **M3:** Execute reproducible analysis, compile final PDF report & slides.
- **M4:** Replace vector placeholder plates with curated generated visual assets in `public/images/`.
- **M5:** Upload compressed `.mp4`/`.webm` reels to `public/motion/` and connect `videoSrc`.
- **M6:** Mount interactive spread-based ebook reader in Archive & Projects.
- **M7:** Replace placeholder student profile/links in `src/data/siteConfig.js` and optionally wire `src/integrations/storageBoundary.js` to Supabase Storage + Auth.
