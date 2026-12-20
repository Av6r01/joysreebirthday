import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX, Music2 } from 'lucide-react';
import { useGift } from '../context/GiftContext';

function formatTime(value: number) {
  if (!Number.isFinite(value)) return '0:00';
  return `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`;
}

export function MusicPlayer() {
  const { gift, mediaUrls } = useGift();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const source = gift.audioSrc || (gift.audioId ? mediaUrls[gift.audioId] : undefined);

  useEffect(() => { setPlaying(false); setCurrent(0); }, [source]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || !source) return;
    if (audio.paused) {
      try { await audio.play(); setPlaying(true); } catch { setPlaying(false); }
    } else { audio.pause(); setPlaying(false); }
  };

  return (
    <div className="music-player">
      {source && <audio ref={audioRef} src={source} loop onTimeUpdate={event => setCurrent(event.currentTarget.currentTime)} onLoadedMetadata={event => setDuration(event.currentTarget.duration)} onEnded={() => setPlaying(false)} />}
      <div className="player-disc"><Music2 size={17} /></div>
      <div className="player-track"><b>{gift.musicTitle}</b><span>{source ? gift.musicArtist : 'Add a song in the Edit Studio'}</span><div className="player-progress"><span style={{ width: duration ? `${current / duration * 100}%` : '0%' }} /></div></div>
      <button onClick={toggle} disabled={!source} aria-label={playing ? 'Pause music' : 'Play music'} className="player-control">{playing ? <Pause size={16} /> : <Play size={16} />}</button>
      <button onClick={() => { const audio = audioRef.current; if (audio) { audio.muted = !audio.muted; setMuted(audio.muted); } }} disabled={!source} aria-label={muted ? 'Unmute music' : 'Mute music'} className="player-control player-volume">{muted ? <VolumeX size={16} /> : <Volume2 size={16} />}</button>
      <span className="player-clock">{formatTime(current)}</span>
    </div>
  );
}
