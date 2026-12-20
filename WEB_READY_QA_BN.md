# Web-ready package QA

- Base: repaired application source and optimized media from the second handoff workflow.
- Project files are at archive root for direct GitHub repository replacement.
- Static media placed under `public/media/` and paths retained as `/media/...`.
- Optimized public media: 26 WebP photos, 7 MP4 clips, 7 posters, 1 MP4 highlight reel, 1 highlight-reel preview image.
- `src/vite-env.d.ts` added for Vite's `import.meta.env` TypeScript declarations.
- Vercel install/build/output settings made explicit in `vercel.json`.
- Node 22 pinned through `.nvmrc`.
- No raw originals, storyboard frames, contact sheets, `node_modules`, or stale duplicate legacy media folders are included in this deploy-focused archive.

## Not claimed as completed

A clean npm install, TypeScript typecheck, Vite production build, and real-browser QA were not completed in this environment because npm registry access timed out. The deploy package therefore has not been represented as a prebuilt `dist/` static site. Vercel will install the locked dependencies and run the build after the repository is pushed.
