# Future Integration Guide (M2–M7)

This folder (`src/integrations/`) marks the exact hook points where upcoming milestones attach to the M1 foundation without rewriting the core layout:

- **M2 (Dataset Selection & Topic):** Update `researchItems[0]` and `portfolioProjects[0]` in `src/data/portfolioData.js`, and attach dataset metadata files in `public/downloads/` + `src/data/resourceCatalog.js`.
- **M3 (Data Analysis & Report):** Replace placeholder text in `researchItems[1]`, add compiled PDF report & presentation files to `public/downloads/`, and set `available: true` plus `href` in `src/data/resourceCatalog.js`.
- **M4 (Generated Images & Visual Assets):** Add generated images under `public/images/` and set `imageSrc` on `galleryItems` in `src/data/portfolioData.js`.
- **M5 (Motion Effect):** Place `.mp4` / `.webm` reels in `public/motion/` and set `videoSrc` / `posterSrc` on `motionItems` in `src/data/portfolioData.js`.
- **M6 (Interactive Ebook):** Link or embed the interactive ebook module (e.g., from `public/ebook/` or a dedicated component) from `.ebook-slot-card` in `Archive.jsx` and `proj-interactive-ebook`.
- **M7 (Final Integration & Deployment):** Update `siteConfig.js` with real student identity, custom audio in `public/audio/`, and run final Netlify build & browser QA.
- **Optional Future Dynamic Storage & Auth:** Implement `src/integrations/storageBoundary.js` with Supabase Storage + Auth (`VITE_SUPABASE_URL` and public anon key only; never embed service-role keys in frontend code).
