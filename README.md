# AURELION: Timeless Craft. Infinite Prestige.

**Live Website:** https://watch-website-five-psi.vercel.app/

Cinematic luxury-watch website built using React + Vite, GSAP + ScrollTrigger, and Lenis smooth scrolling.

## Pages

- `/` – Home
- `/collections` – Watch collections with filters
- `/watch/:slug` – Six immersive individual watch pages
- `/story` – Our Story
- `/craftsmanship` – Craftsmanship
- `/contact` – Private appointment form (demo only; connect to a form service to receive submissions)

## Run Locally

```bash
npm install
npm run dev
```

Open: http://localhost:5173

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Deploy to Vercel

Import the GitHub repository into Vercel.

- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

The `vercel.json` file includes route rewrites for the website's pages.

## Assets (`public/assets`)

- `video/aurelion-exploded.mp4` – Uploaded video used on the website.
- `watches/*.jpg|webp` – Six watch collection images.
- `hero/`, `details/`, `brand/` – Images extracted from the video, including front views, dials, bezels, bracelets, movements and exploded views.

To replace a collection image, update the file in `public/assets/watches/` or edit `src/data.js`.

## Technologies Used

- React
- Vite
- GSAP
- GSAP ScrollTrigger
- Lenis Smooth Scrolling
- CSS
- JavaScript

## Notes

- Brand names and trademarks belong to their respective owners.
- Product prices displayed are fictional.
- Fonts: Cormorant Garamond and Jost (Google Fonts).
- Contact form is currently a frontend demo and does not submit actual appointments.

---

**AURELION – Timeless Craft. Infinite Prestige.**
