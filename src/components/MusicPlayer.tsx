import { useEffect, useRef, useState } from 'react';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useGift } from '../context/GiftContext';

function formatTime(value: number) {
  if (!Number.isFinite(value)) return '0:00';
  return `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`;
}

export function MusicPlayer() {
  const { gift, mediaUrls } = useGift();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState('');

  // A visitor-uploaded replacement takes priority; otherwise use the MP3 bundled with the site.
  const source = gift.audioId ? mediaUrls[gift.audioId] : gift.audioSrc;

  useEffect(() => {
    const audio = audioRef.current;
    setPlaying(false);
    setMuted(true);
    setCurrent(0);
    setDuration(0);
    setAudioError('');
    if (!audio || !source) return;

    audio.pause();
    audio.currentTime = 0;
    audio.loop = true;
    audio.volume = 0.82;
    audio.muted = true;

    // Start silently on page load. Most browsers permit muted autoplay.
    void audio.play().then(() => {
      setPlaying(true);
      setAudioError('');
    }).catch(() => {
      setPlaying(false);
      setAudioError('Auto-play blocked · Tap Play to start');
    });

    // The first interaction anywhere on the page is used to enable sound.
    // This is a real user gesture, so it also retries playback if autoplay was blocked.
    const unlockSound = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest('.music-player')) return;
      audio.muted = false;
      setMuted(false);
      setAudioError('');
      if (audio.paused) {
        void audio.play().then(() => setPlaying(true)).catch(() => {
          setPlaying(false);
          setAudioError('Tap Play to start the music');
        });
      }
      window.removeEventListener('pointerdown', unlockSound, true);
      window.removeEventListener('keydown', unlockSound, true);
    };

    window.addEventListener('pointerdown', unlockSound, true);
    window.addEventListener('keydown', unlockSound, true);
    return () => {
      window.removeEventListener('pointerdown', unlockSound, true);
      window.removeEventListener('keydown', unlockSound, true);
    };
  }, [source]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio || !source) return;
    if (audio.paused) {
      audio.muted = false;
      setMuted(false);
      try {
        await audio.play();
        setAudioError('');
      } catch {
        setPlaying(false);
        setAudioError('Could not start audio · Tap Play again');
      }
    } else {
      audio.pause();
    }
  };

  const toggleSound = async () => {
    const audio = audioRef.current;
    if (!audio || !source) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && audio.paused) {
      try {
        await audio.play();
        setAudioError('');
      } catch {
        setPlaying(false);
        setAudioError('Tap Play to start the music');
      }
    }
  };

  if (!source) return null;

  return (
    <div className="music-player" role="group" aria-label="Birthday soundtrack controls">
      <audio
        ref={audioRef}
        src={source}
        loop
        preload="auto"
        autoPlay
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={event => setCurrent(event.currentTarget.currentTime)}
        onLoadedMetadata={event => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
        onError={() => {
          setPlaying(false);
          setAudioError('Music file unavailable · Refresh the website');
        }}
      />
      <div className={`player-disc ${playing ? 'is-playing' : ''}`} aria-hidden="true"><Music2 size={17} /></div>
      <div className="player-track">
        <b>{gift.musicTitle || 'Reha'}</b>
        <span aria-live="polite">{audioError || (muted ? 'Playing muted · Tap anywhere for sound' : (gift.musicArtist || 'Birthday soundtrack'))}</span>
        <div className="player-progress" role="progressbar" aria-label="Music progress" aria-valuemin={0} aria-valuemax={Math.max(duration, 1)} aria-valuenow={Math.min(current, duration || 0)}>
          <span style={{ width: duration ? `${Math.min(100, current / duration * 100)}%` : '0%' }} />
        </div>
      </div>
      <button type="button" onClick={() => void togglePlayback()} aria-label={playing ? 'Pause music' : 'Play music'} className="player-control">
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <button type="button" onClick={() => void toggleSound()} aria-label={muted ? 'Turn sound on' : 'Mute music'} className="player-control player-volume">
        {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
      <span className="player-clock" aria-label="Current playback time">{formatTime(current)}</span>
    </div>
  );
}
