# Birthday Surprise Studio

A responsive, animated birthday microsite built with React, TypeScript and Vite. It is designed as a deployable static website for Vercel, with a browser-based editor at `/edit`.

## What is included

For the full Bengali setup and Vercel deployment walkthrough, read [START_HERE_BN.md](./START_HERE_BN.md).

- A full birthday experience page with a theatrical curtain intro/countdown, personalized hero and age reveal, story introduction, reasons cards, draggable photo wall, paginated scrapbook, photo gallery/lightbox, memory timeline, magazine-cover view, nickname gallery, interactive letter, flip-able VIP pass, animated cake/candles, chat-style messages and footer.
- Four visual themes: Rose, Lavender, Peach and Midnight.
- A music player that requires an explicit visitor click before playback. This avoids browser autoplay restrictions.
- A candle interaction that supports both a manual blow-out button and optional microphone-based blow detection after the visitor explicitly grants permission.
- An Edit Studio for changing the recipient, age, date, headline, subtitle, message text, photo gallery, soundtrack and theme.
- Photo and audio upload using IndexedDB in the browser. Media does not get embedded into localStorage.
- An export function that creates `birthday-deployment-package.zip`, including `gift-config.json`, uploaded media and deployment instructions.
- Vercel SPA rewrite configuration, mobile layouts, keyboard focus states and reduced-motion handling.

## Run locally on Windows 11

Install Node.js LTS first. Then open PowerShell in this project folder:

```powershell
npm install
npm run dev
```

Open the local URL shown by Vite, normally `http://localhost:5173`.

To edit the birthday content, open:

```text
http://localhost:5173/edit
```

The public-facing birthday experience is at `/`. The editor is intentionally not exposed in the recipient-facing navigation; open `/edit` directly when you are customizing the site. The extra pages are available at `/album` and `/letter`.

## Personalize and publish

1. Run the project locally and open `/edit`.
2. Enter the recipient's name, age, birthday, headline, subtitle and personal message.
3. Pick one of the four themes.
4. Upload the photos you have permission to publish. Add captions to each photo.
5. Optionally upload a song. Keep the audio file at or below 25 MB.
6. Click **Export deployment ZIP**.
7. Extract `birthday-deployment-package.zip`.
8. Copy `gift-config.json` into this project's `public/` folder.
9. Copy the exported `media/` folder into this project's `public/` folder. The final paths should look like:

```text
public/
  gift-config.json
  media/
    photo-....jpg
    birthday-song.mp3
```

10. Build and verify the production version:

```powershell
npm run build
npm run preview
```

11. Push the project to GitHub. Import that repository in Vercel. Use the defaults:

```text
Framework preset: Vite
Build command: npm run build
Output directory: dist
Install command: npm install
```

No environment variables or server-side API are required. `vercel.json` routes client-side paths back to `index.html`.

## Important publishing behaviour

The Edit Studio autosaves changes in the current browser only. That is useful for local editing, but it is not a shared database. The `/edit` route has no password protection. It is not linked from the recipient-facing navigation, and its edits are local-only, but anyone who knows the path can open the studio UI in their own browser. Remove the `/edit` route from `src/App.tsx` before deployment if you do not want recipients to see it. A visitor on another device cannot see unexported browser edits. To publish changes, export the deployment ZIP, place its `gift-config.json` and `media/` files inside `public/`, rebuild and redeploy.

Uploaded photos and audio live in IndexedDB while editing. They are included in the exported ZIP so they can be served by Vercel as static files. The exported media becomes publicly accessible on the deployed website. Do not upload private images, copyrighted music or anyone's personal information without permission.

The `Reset local edits` button clears the local editor configuration and reloads the deployed/default configuration. It does not delete media from the current IndexedDB database unless the corresponding media item is removed in the editor first.

## Project structure

```text
src/
  components/       Reusable page sections and interactions
  context/          Gift configuration and media state
  data/             Starter birthday content
  lib/              IndexedDB and ZIP export utilities
  pages/            Experience page and Edit Studio
  types.ts          TypeScript content models
  styles.css        Design system, animations and responsive layouts
public/
  gift-config.json  Created by the export workflow
  media/            Created by the export workflow
```

## Commands

```powershell
npm run dev       # Local development server
npm run typecheck # TypeScript validation
npm run build     # Type-check and production build
npm run preview   # Preview the production build locally
```

## Design and technical notes

- The website is a static frontend. It has no login, visitor tracking, database, admin API or server-side upload endpoint. Unlike the GitHub reference project, it does not create MongoDB-backed birthday sessions or generate unique database URLs; the published Vercel site URL is the shareable birthday page.
- Uploaded local files are stored in IndexedDB and included in a downloadable static deployment package.
- Music playback is user-initiated. Autoplay with sound is intentionally not forced.
- The layout adapts to mobile and desktop. `prefers-reduced-motion` is respected in CSS.
- Text and theme settings are data-driven in `GiftConfig`, not scattered through the page components.
