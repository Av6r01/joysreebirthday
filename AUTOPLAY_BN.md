# Website music autoplay

- The supplied `Reha - Vanshh (Official Lyric Visualizer).mp3` is bundled at `public/audio/reha-vanshh.mp3`.
- The site uses a native HTML audio element. No YouTube iframe, embedded video panel, or external YouTube view is opened.
- One shared player stays mounted across Home (`/`), Album (`/album`), and Letter (`/letter`). Navigating between these public routes does not restart the track.
- On page load, the player requests muted autoplay. The first tap, click, or keyboard interaction outside the player attempts to enable sound. If autoplay is blocked, the visible Play and speaker controls are available.
- The player is compact on mobile. Play/Pause and Sound controls remain visible; the timer is hidden on narrow screens to preserve space.

## Browser limitation

Browsers may block audible autoplay until the visitor interacts with the page. The site cannot override that policy. Muted autoplay is attempted first, then the first user interaction enables sound. The Play button remains as a fallback.
