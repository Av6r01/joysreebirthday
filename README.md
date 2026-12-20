# Joyshree Birthday Studio

A Vite + React birthday experience prepared for Vercel deployment.

## Included

- 17th birthday experience for Joyshree.
- Bengali birthday messages and photo/video captions.
- English and natural Banglish navigation, helper text and UI controls.
- Six-page scrapbook with Bangla, English and Banglish message layers.
- Optimized WebP photo collection, MP4 memories, posters and highlight reel.
- Local Reha — Vanshh MP3 soundtrack at `public/audio/reha-vanshh.mp3`.
- A compact shared music player across Home, Album and Letter pages.
- Footer credit: `a little gift from Avro Roy`.

## Music behavior

The soundtrack is bundled with the website; no YouTube iframe is used. The site requests muted autoplay, then tries to enable sound after the visitor's first interaction. Play/Pause and Sound controls remain available, including on mobile. Audible autoplay before a visitor gesture is restricted by modern browsers.

## Development

```bash
npm ci
npm run typecheck
npm run build
npm run preview
```

## Vercel

- Framework: Vite
- Root: `./`
- Install: `npm ci`
- Build: `npm run build`
- Output directory: `dist`

The `public/` directory is copied into the production build, including `audio/` and `media/`.
