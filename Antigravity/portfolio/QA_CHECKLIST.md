# QA Checklist — M1 Student Portfolio

Status legend:
- **Tested and verified** (`[x]`): Statically verified in files and PowerShell checks during this session.
- **Implemented but not verified** (`[ ]`): Implemented in source code, awaiting Node.js + browser runtime verification.

---

## 1. Structure, Recovery & Deployment Config (Tested and verified Statically)

- [x] Pre-edit timestamped backup created (`backups/portfolio_pre_update_2026-12-03_1429.zip`) and original 2026-11-30 ZIP preserved.
- [x] `package.json` valid JSON (`react`, `react-dom`, `@vitejs/plugin-react`, `vite` + `dev` / `build` / `preview`).
- [x] `vite.config.js` outputs static bundle to `dist/`.
- [x] `netlify.toml` sets `command = "npm run build"`, `publish = "dist"`, headers, and SPA `/* -> /index.html` redirect.
- [x] Zero missing relative imports across `src/**/*.js` and `src/**/*.jsx`.
- [x] All 12 sections (`home`, `about`, `projects`, `research`, `activities`, `skills`, `achievements`, `motion`, `gallery`, `archive`, `journal`, `contact`) exist in JSX and match `siteConfig.sections`.
- [x] All starter downloads (`/downloads/m1-portfolio-overview.md`, `/downloads/m2-dataset-proposal-template.csv`, `/downloads/m3-research-brief-template.md`) exist in `public/downloads/`.
- [x] Public components (`src/components/*.jsx`) expose zero admin controls, zero secret keys, and filter resources strictly via `getPublicResources()`.
- [x] Zero fabricated awards, results, or personal records; unknown data marked as editable placeholders.

---

## 2. Build & Deployment (Blocked Here — Node.js / npm Not Installed; Implemented but not verified)

- [ ] Run `cd portfolio && npm install` cleanly.
- [ ] Run `npm run build` and verify `portfolio/dist/index.html` and `portfolio/dist/assets/*` build with zero errors.
- [ ] Run `npm run preview` and confirm zero console errors or 404s.
- [ ] Push to GitHub and deploy on Netlify (`Base directory: portfolio`, `Build command: npm run build`, `Publish directory: dist`); verify direct URL refresh works via SPA redirect.

---

## 3. Functional & Responsive Checks (Implemented but not verified in Browser)

- [ ] **Navigation & Links:** Test all 8 primary desktop links, the `More` dropdown (`Activities`, `Skills`, `Achievements`, `Motion`), all 12 mobile drawer links, and footer links.
- [ ] **Responsive Layouts:** Inspect desktop (`1280px+`), tablet (`768px–1020px`), and mobile (`375px`) viewports; confirm scrollable mobile drawer and zero horizontal overflow.
- [ ] **Language Toggle (`EN / KO`):** Verify `<html lang>`, document title, all 12 sections, resource cards, and modals switch accurately.
- [ ] **Theme Toggle (`Light / Dark`):** Verify `data-theme`, contrast, and `localStorage` persistence.
- [ ] **Projects & 10-Field Details Modal:** Test category filters and inspect all 10 detail fields, linked gallery plates, and attached public resources.
- [ ] **Resource Previews & Downloads:** Test MD and CSV table previews in `FilePreviewModal`, download actions, and verify `arc-private-working-notes` (`visibility: 'private'`) never appears publicly.
- [ ] **Activities, Skills, Achievements, Journal:** Verify cards render cleanly and Journal entry modal opens/closes via `Escape` and close button.
- [ ] **Motion & Gallery:** Test Motion slot switcher (media-pending state) and Gallery category filter + plate inspector modal.
- [ ] **Contact & Music:** Test `Copy Email` (including fallback), `Compose Email`, guarded placeholder external links, and background music toggle (`ON` / `Sound Ready` / `OFF`).
