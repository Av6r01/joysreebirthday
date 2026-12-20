# Joyshree Birthday Studio

React 19 + TypeScript + Vite দিয়ে তৈরি বাংলা birthday website। এই ZIP-এ project root সরাসরি রাখা হয়েছে, তাই extract করার পর `package.json`, `src/`, `public/` এবং `vercel.json` একই folder-এ পাবে।

## Run locally

Node.js 22 ব্যবহার করো। PowerShell-এ extracted project folder খুলে:

```powershell
npm ci
npm run dev
```

Local URL সাধারণত `http://localhost:5173/`।

## Website content

- Fixed birthday age: 17 years. Existing saved 16-year-old copy is migrated to 17 when the site opens.
- Six interactive scrapbook notes with Bangla, English and Banglish, working next/previous controls, page dots, keyboard paging and mobile swipe.

- Bengali birthday greeting, opening note, full letter and timeline.
- ২৬টি optimized WebP photo.
- ৭টি H.264 MP4 portrait video, ৭টি poster এবং ১টি silent highlight reel.
- Cake interaction, short messages, themes, lightbox and motion effects.
- `/album` and `/letter` subpages.
- Development-only local editor at `/edit`.

All web-ready media files used by the website are already under `public/media/`. Original files and storyboards are deliberately excluded from this deploy-focused ZIP.

## Vercel deployment

This project is configured for Vercel in `vercel.json`:

- Install: `npm ci`
- Build: `npm run build`
- Output: `dist`
- SPA rewrites for client-side routes.

For complete GitHub/Vercel steps, read [DEPLOY_BN.md](./DEPLOY_BN.md). For Windows setup, read [START_HERE_BN.md](./START_HERE_BN.md).

## QA honesty

Source and media-path checks, 34 image-integrity checks, and full decode checks for all 8 MP4 files passed. npm registry access timed out in the build environment, so a clean `npm ci`, full TypeScript build, Vite production build, and real-browser visual test could not be completed there. Do not treat this package as a prebuilt `dist` website. Vercel will build it after the source is pushed to the connected GitHub repository.


**Music:** The YouTube soundtrack loads automatically and requests muted autoplay. The first tap/click/key interaction outside the player asks to enable sound; the speaker icon can also turn sound on/off. Browser restrictions may still require a Play press.
