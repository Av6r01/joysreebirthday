# Joyshree Birthday Studio · Updated web-ready QA

## Current changes

- Replaced the YouTube player with the supplied local MP3 at `public/audio/reha-vanshh.mp3`.
- Removed the large YouTube iframe panel and YouTube open link from the visitor-facing website.
- Kept one shared player across Home, Album, and Letter pages; route navigation does not remount it.
- Added muted autoplay, first-interaction sound enable, Play/Pause and Sound controls.
- Kept the music controls compact and usable on mobile; the volume button remains visible.
- The editor can still accept a custom audio upload. That upload takes priority over the bundled song; removing it restores the bundled song.
- Updated the editor's deployment export so it includes the bundled `audio/` asset.
- Refreshed non-caption website UI copy with English and natural Banglish. Photo and video captions remain in Bengali. Main birthday greetings and letter content remain in Bengali.
- Preserved the 17-year-old birthday copy, six-note scrapbook, album assets, video assets, and `a little gift from Avro Roy` footer credit.

## Media details

- MP3: 3,403,516 bytes, MP3 codec, 44,100 Hz, stereo, approximately 224.86 seconds.
- Bundled static media references remain under `public/media/`.

## Verification boundary

Archive structure, media file presence, source-level syntax checks, local asset references, and YouTube iframe removal can be verified offline. A dependency-backed TypeScript/Vite build and real-device browser autoplay test require the project dependencies and a browser session. Do not treat those as passed unless run in the target environment.
