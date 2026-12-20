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
  const [audioError, setAudioError] = useState('');
  const source = gift.audioSrc || (gift.audioId ? mediaUrls[gift.audioId] : undefined);

  useEffect(() => {
    const audio = audioRef.current;
    audio?.pause();
    if (audio) { audio.currentTime = 0; audio.muted = false; }
    setPlaying(false);
    setMuted(false);
    setCurrent(0);
    setDuration(0);
    setAudioError('');
  }, [source]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || !source) return;
    if (audio.paused) {
      try { await audio.play(); setAudioError(''); } catch { setPlaying(false); setAudioError('অডিওটি চালানো যাচ্ছে না। অন্য ফাইল দিয়ে চেষ্টা করো।'); }
    } else { audio.pause(); setPlaying(false); }
  };

  return (
    <div className="music-player">
      {source && <audio ref={audioRef} src={source} loop preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={event => setCurrent(event.currentTarget.currentTime)} onLoadedMetadata={event => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)} onError={() => { setPlaying(false); setAudioError('অডিও ফাইলটি পাওয়া যাচ্ছে না বা চালানো যাচ্ছে না।'); }} />}
      <div className={`player-disc ${playing ? 'is-playing' : ''}`}><Music2 size={17} /></div>
      <div className="player-track"><b>{gift.musicTitle}</b><span aria-live="polite">{audioError || (source ? gift.musicArtist : 'স্টুডিও থেকে নিজের অনুমোদিত অডিও যোগ করো')}</span><div className="player-progress"><span style={{ width: duration ? `${current / duration * 100}%` : '0%' }} /></div></div>
      <button type="button" onClick={toggle} disabled={!source} aria-label={playing ? 'গান থামাও' : 'গান চালাও'} className="player-control">{playing ? <Pause size={16} /> : <Play size={16} />}</button>
      <button type="button" onClick={() => { const audio = audioRef.current; if (audio) { audio.muted = !audio.muted; setMuted(audio.muted); } }} disabled={!source} aria-label={muted ? 'শব্দ চালু করো' : 'শব্দ বন্ধ করো'} className="player-control player-volume">{muted ? <VolumeX size={16} /> : <Volume2 size={16} />}</button>
      <span className="player-clock">{formatTime(current)}</span>
    </div>
  );
}
