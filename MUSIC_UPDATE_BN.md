# Local MP3 soundtrack update

## Included soundtrack

- Track: `Reha — Vanshh`
- Source file: user-supplied `Reha - Vanshh (Official Lyric Visualizer).mp3`
- Website path: `public/audio/reha-vanshh.mp3`
- Duration: approximately 3 minutes 45 seconds
- Format: MP3, 44.1 kHz, stereo

## Playback behavior

- The audio is served by the birthday website itself. No YouTube embed, YouTube video player, or external watch page is used.
- A single `MusicPlayer` is mounted globally for the public Home, Album, and Letter routes, so route changes do not recreate the audio element.
- The player attempts muted autoplay on page load, then enables sound after the visitor's first interaction.
- Play/Pause and mute/unmute controls are available on desktop and mobile. The mobile layout keeps both controls visible and removes the timer to avoid crowding.
- A custom audio upload made in the editor takes priority. Removing that custom file restores the bundled Reha soundtrack.

## Deployment package export

The editor's deployment ZIP now includes the built-in `audio/` directory when the bundled track is selected. Copy that directory into `public/` along with the other exported assets.

## Browser limitation

Audible autoplay without a user gesture cannot be guaranteed. The browser may begin the track muted; the first tap/click enables sound. If even muted autoplay is blocked, the visitor can tap Play.
