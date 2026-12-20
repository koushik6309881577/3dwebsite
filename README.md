# AURELION: Timeless Craft. Infinite Prestige.

Cinematic luxury-watch website. React + Vite, GSAP + ScrollTrigger, Lenis smooth scrolling.

## Pages
`/` Home · `/collections` (filters) · `/watch/:slug` (six immersive product pages) · `/story` · `/craftsmanship` · `/contact` (appointment form: demo only, wire it to a form service)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the build locally
```

## Deploy to Vercel
Import the folder (or run `npx vercel`). Framework preset: Vite. `vercel.json` already rewrites all routes to `index.html` for the multi-page routing. Build `npm run build`, output `dist` (already set in `vercel.json`).

## Assets (`public/assets`)
- `video/aurelion-exploded.mp4`: your uploaded video, used unmodified.
- `watches/*.jpg|webp`: six cards (840x1200, 7:10), each cropped from your six-brand collage and upscaled/sharpened.
- `hero/`, `details/`, `brand/`: stills extracted from the video (front view, dial, bezel, bracelet, movement, exploded view).

To swap a collection image, replace the file in `public/assets/watches/` (keep 840x1200) or edit `src/data.js`.

## Notes
- Brand names/trademarks in the collection belong to their owners; prices are fictional.
- Fonts (Cormorant Garamond, Jost) load from Google Fonts.
