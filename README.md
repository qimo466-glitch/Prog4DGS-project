# Prog4DGS Project Page

Official project page for **Progressive 4D Gaussian Splatting for Dynamic Scene Rendering** (Camera-Ready version), built with `academic-project-page-template-vue` following the clean layout of [ComGS](https://chenjiacong-1005.github.io/ComGS/).

## Page Sections

1. **Title & Authors** (`src/components/sections/Title.vue`) — Acceptance banner, full author list, affiliations, and three quick buttons (**Paper / Appendix / Code**)
2. **Visual Showcase Carousel** (`src/components/sections/Carousel.vue`) — 3-column Swiper carousel (supports looping `.mp4` videos; currently shows high-res rendered previews until `.mp4` files are added)
3. **Abstract** (`src/components/sections/Abstract.vue` & `src/components/mds/abstract.mdx`)
4. **Method Overview** (`src/components/sections/Method.vue`) — Pipeline overview figure
5. **Quantitative & Qualitative Results** (`src/components/sections/Results.vue`) — Rate-distortion curves & visual comparisons
6. **Citation** (`src/components/sections/BibTeX.vue`) — One-click BibTeX copy card

## Quick Customization Before Publishing

1. **Enable Appendix PDF button**:
   - Copy your Appendix PDF to `public/docs/appendix.pdf`.
   - In `src/components/sections/Title.vue`, set `disabled: false` for the `Appendix` button.
2. **Enable Code button & Header GitHub link**:
   - In `src/components/sections/Title.vue`, update the `Code` button's `link` to your repository URL and set `disabled: false` (and optionally change name to `'Code'`).
   - In `src/components/Header.vue`, update `home.link` to your GitHub profile URL.
3. **Add Demo Videos to the Carousel**:
   - Place `.mp4` files in `public/carousel/` matching the filenames in `src/components/sections/Carousel.vue`.
   - Change `useVideos: false` to `useVideos: true` in `src/components/sections/Carousel.vue`.

## Local Preview & Build

```bash
npm install
npm run dev
npm run build
```

## Deploy to GitHub Pages

1. Create a new empty repository on your GitHub account (e.g., `Prog4DGS`).
2. Push this project to `main`:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. Wait for GitHub Actions (`.github/workflows/ci.yml`) to build and push `dist/` to the `gh-pages` branch.
4. Go to **Settings → Pages**, select **Deploy from a branch** → **`gh-pages`** (`/ (root)`), and save.
