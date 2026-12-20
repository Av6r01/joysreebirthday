# Website-wide YouTube Music Integration

## Configured soundtrack

`https://youtu.be/x5jfluo1_Yc?si=a7jp0mA2hnewaW_X`

The URL is configured in `src/data/defaultGift.ts`. Playback uses YouTube's privacy-enhanced embed (`youtube-nocookie.com`); the site does not download or rehost the song.

## Where the player appears

- One shared music player is mounted at the app level after the gift configuration is ready.
- The same player remains mounted on the home page (`/`), Album (`/album`) and Letter (`/letter`).
- Route navigation does not unmount or recreate the player iframe, so normal in-site navigation does not restart the soundtrack.
- The editor route (`/edit`) does not show or start the public music player.
- The floating player and YouTube panel use the site's existing responsive styling. The mobile layout keeps the speaker control visible.

## Playback behavior

- The embedded player requests muted autoplay when the visitor opens a public page.
- The first pointer or keyboard interaction outside the music widget sends both play and unmute commands. If the browser or YouTube does not accept that request, the visitor can use the Play and speaker controls.
- Native YouTube controls and a direct YouTube fallback link remain available.
- Closing the embedded panel pauses playback. Reopening it loads the embed again.
- A locally uploaded audio file takes priority over the YouTube URL; clearing that local audio returns to the configured YouTube song.

## Browser restriction

Audible autoplay before a user gesture cannot be guaranteed by a website. This implementation requests muted autoplay first, then requests sound after interaction and exposes explicit controls. Browser settings, data-saving modes, region/network restrictions, or YouTube embedding permissions may still block playback.

## Verification boundary

Archive integrity, source syntax transpilation, relative-import checks, and website-wide player placement can be checked offline. A full Vite production build and live YouTube playback require a complete dependency install and browser/network test. Those are not marked as passed unless actually run.
