import { useCallback, useEffect, useRef, useState } from 'react';
import { ExternalLink, Pause, Play, Volume2, VolumeX, Music2, X } from 'lucide-react';
import { useGift } from '../context/GiftContext';

function formatTime(value: number) {
  if (!Number.isFinite(value)) return '0:00';
  return `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`;
}

function getYouTubeVideoId(value?: string): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : undefined;
    }
    if (!['youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com'].includes(host)) return undefined;
    const fromQuery = url.searchParams.get('v');
    const fromPath = url.pathname.match(/^\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})(?:\b|$)/)?.[1];
    const id = fromQuery || fromPath;
    return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : undefined;
  } catch {
    return undefined;
  }
}

export function MusicPlayer() {
  const { gift, mediaUrls } = useGift();
  const audioRef = useRef<HTMLAudioElement>(null);
  const youtubeFrameRef = useRef<HTMLIFrameElement>(null);
  const autoUnmuteAttemptedRef = useRef(false);
  const youtubeReadyRef = useRef(false);
  const pendingYouTubeCommandsRef = useRef<Array<'playVideo' | 'pauseVideo' | 'mute' | 'unMute'>>([]);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState('');
  // Mount the YouTube player after the shared gift configuration is ready.
  // Muted autoplay is the most reliable option across modern browsers.
  const [youtubeOpen, setYoutubeOpen] = useState(true);
  const [youtubePlaying, setYoutubePlaying] = useState(true);
  const [youtubeMuted, setYoutubeMuted] = useState(true);
  const source = gift.audioSrc || (gift.audioId ? mediaUrls[gift.audioId] : undefined);
  const youtubeVideoId = getYouTubeVideoId(gift.youtubeUrl);

  const sendYouTubeCommand = useCallback((func: 'playVideo' | 'pauseVideo' | 'mute' | 'unMute') => {
    const frame = youtubeFrameRef.current;
    if (!frame?.contentWindow || !youtubeReadyRef.current) {
      pendingYouTubeCommandsRef.current.push(func);
      return;
    }
    frame.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      'https://www.youtube-nocookie.com'
    );
  }, []);

  const handleYouTubeFrameLoad = useCallback(() => {
    youtubeReadyRef.current = true;
    const queued = pendingYouTubeCommandsRef.current.splice(0);
    queued.forEach(command => {
      youtubeFrameRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func: command, args: [] }),
        'https://www.youtube-nocookie.com'
      );
    });
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    setPlaying(false);
    setMuted(true);
    setCurrent(0);
    setDuration(0);
    setAudioError('');
    if (!audio || !source) return;

    audio.currentTime = 0;
    audio.muted = true;
    // Attempt muted autoplay; browsers may still block it due to user or device settings.
    void audio.play().then(() => {
      setPlaying(true);
      setAudioError('');
    }).catch(() => {
      setPlaying(false);
      setAudioError('অটো-প্লে বন্ধ আছে। গান শুনতে Play চাপো।');
    });
  }, [source]);

  useEffect(() => {
    setYoutubeOpen(true);
    setYoutubePlaying(true);
    setYoutubeMuted(true);
    youtubeReadyRef.current = false;
    pendingYouTubeCommandsRef.current = [];
    autoUnmuteAttemptedRef.current = false;
  }, [youtubeVideoId]);

  useEffect(() => {
    if (!youtubeVideoId || source || !youtubeOpen) return;
    const enableSoundOnFirstPageGesture = (event: Event) => {
      if (autoUnmuteAttemptedRef.current) return;
      const target = event.target;
      // The dedicated speaker button has its own explicit toggle action.
      if (target instanceof Element && target.closest('.youtube-music-player')) return;
      autoUnmuteAttemptedRef.current = true;
      // Start playback as well as enabling sound. This also recovers when autoplay was blocked.
      sendYouTubeCommand('playVideo');
      sendYouTubeCommand('unMute');
      setYoutubeMuted(false);
      setYoutubePlaying(true);
    };
    window.addEventListener('pointerdown', enableSoundOnFirstPageGesture, true);
    window.addEventListener('keydown', enableSoundOnFirstPageGesture, true);
    return () => {
      window.removeEventListener('pointerdown', enableSoundOnFirstPageGesture, true);
      window.removeEventListener('keydown', enableSoundOnFirstPageGesture, true);
    };
  }, [youtubeVideoId, source, youtubeOpen, sendYouTubeCommand]);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio || !source) return;
    if (audio.paused) {
      try {
        // A direct Play click is a user gesture, so start with sound enabled.
        audio.muted = false;
        setMuted(false);
        await audio.play();
        setAudioError('');
      } catch {
        setPlaying(false);
        setAudioError('অডিওটি চালানো যাচ্ছে না। আবার চেষ্টা করো।');
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  if (!source && youtubeVideoId) {
    const youtubeWatchUrl = `https://www.youtube.com/watch?v=${youtubeVideoId}`;
    const origin = typeof window !== 'undefined' ? `&origin=${encodeURIComponent(window.location.origin)}` : '';
    const embedUrl = `https://www.youtube-nocookie.com/embed/${youtubeVideoId}?autoplay=1&mute=1&controls=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1${origin}`;

    const toggleYouTubePlayback = () => {
      if (!youtubeOpen) {
        autoUnmuteAttemptedRef.current = false;
        setYoutubeOpen(true);
        setYoutubePlaying(true);
        setYoutubeMuted(true);
        return;
      }
      const nextPlaying = !youtubePlaying;
      sendYouTubeCommand(nextPlaying ? 'playVideo' : 'pauseVideo');
      setYoutubePlaying(nextPlaying);
    };

    const toggleYouTubeSound = () => {
      const nextMuted = !youtubeMuted;
      sendYouTubeCommand(nextMuted ? 'mute' : 'unMute');
      if (!nextMuted) sendYouTubeCommand('playVideo');
      setYoutubeMuted(nextMuted);
      setYoutubePlaying(true);
    };

    const stopAndCloseYouTube = () => {
      sendYouTubeCommand('pauseVideo');
      setYoutubePlaying(false);
      setYoutubeOpen(false);
    };

    return (
      <div className="music-player youtube-music-player">
        {youtubeOpen && (
          <div className="youtube-music-panel" role="dialog" aria-label="YouTube music player">
            <div className="youtube-panel-heading">
              <div>
                <b>{gift.musicTitle || 'তোমার জন্য একটি গান'}</b>
                <span>{youtubeMuted ? 'স্বয়ংক্রিয়ভাবে চলছে · শব্দ বন্ধ' : 'গান চলছে · শব্দ চালু'}</span>
              </div>
              <button type="button" className="youtube-panel-close" onClick={stopAndCloseYouTube} aria-label="গান থামাও ও বন্ধ করো"><X size={16} /></button>
            </div>
            <iframe
              ref={youtubeFrameRef}
              key={youtubeVideoId}
              onLoad={handleYouTubeFrameLoad}
              src={embedUrl}
              title={gift.musicTitle || 'Birthday soundtrack'}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <div className="youtube-player-hint">ওয়েবসাইটের সব পেজে এই গানটি থাকবে। পেজ খোলার সময় নীরবে শুরু হওয়ার চেষ্টা করবে; প্রথমবার স্ক্রিনে ট্যাপ/ক্লিক করলে play ও sound চালুর চেষ্টা হবে। কাজ না হলে নিচের Play ও স্পিকার বোতাম চাপো।</div>
            <a className="youtube-open-link" href={youtubeWatchUrl} target="_blank" rel="noreferrer"><ExternalLink size={13} /> YouTube-এ খুলুন</a>
          </div>
        )}
        <div className={`player-disc ${youtubeOpen && youtubePlaying ? 'is-playing' : ''}`}><Music2 size={17} /></div>
        <div className="player-track">
          <b>{gift.musicTitle || 'তোমার জন্য একটি গান'}</b>
          <span aria-live="polite">{!youtubeOpen ? 'গান বন্ধ আছে' : youtubeMuted ? 'অটো-প্লে চলছে · প্রথম ট্যাপে শব্দ চালু হবে' : 'গান চলছে · শব্দ চালু'}</span>
          <div className="player-progress youtube-progress"><span className={youtubeOpen && youtubePlaying ? 'active' : ''} /></div>
        </div>
        <button type="button" onClick={toggleYouTubePlayback} aria-label={youtubePlaying && youtubeOpen ? 'গান থামাও' : 'গান চালাও'} className="player-control">{youtubePlaying && youtubeOpen ? <Pause size={16} /> : <Play size={16} />}</button>
        <button type="button" onClick={toggleYouTubeSound} disabled={!youtubeOpen} aria-label={youtubeMuted ? 'শব্দ চালু করো' : 'শব্দ বন্ধ করো'} className="player-control player-volume">{youtubeMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}</button>
        <a href={youtubeWatchUrl} target="_blank" rel="noreferrer" aria-label="YouTube-এ গান খোলো" className="player-control player-youtube-link"><ExternalLink size={15} /></a>
      </div>
    );
  }

  return (
    <div className="music-player">
      {source && <audio ref={audioRef} src={source} loop preload="auto" autoPlay muted={muted} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={event => setCurrent(event.currentTarget.currentTime)} onLoadedMetadata={event => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)} onError={() => { setPlaying(false); setAudioError('অডিও ফাইলটি পাওয়া যাচ্ছে না বা চালানো যাচ্ছে না।'); }} />}
      <div className={`player-disc ${playing ? 'is-playing' : ''}`}><Music2 size={17} /></div>
      <div className="player-track"><b>{gift.musicTitle}</b><span aria-live="polite">{audioError || (source ? (muted ? 'অটো-প্লে চলছে · শব্দ বন্ধ' : gift.musicArtist) : 'স্টুডিও থেকে নিজের অনুমোদিত অডিও যোগ করো')}</span><div className="player-progress"><span style={{ width: duration ? `${current / duration * 100}%` : '0%' }} /></div></div>
      <button type="button" onClick={toggleAudio} disabled={!source} aria-label={playing ? 'গান থামাও' : 'গান চালাও'} className="player-control">{playing ? <Pause size={16} /> : <Play size={16} />}</button>
      <button type="button" onClick={() => { const audio = audioRef.current; if (audio) { audio.muted = !audio.muted; setMuted(audio.muted); } }} disabled={!source} aria-label={muted ? 'শব্দ চালু করো' : 'শব্দ বন্ধ করো'} className="player-control player-volume">{muted ? <VolumeX size={16} /> : <Volume2 size={16} />}</button>
      <span className="player-clock">{formatTime(current)}</span>
    </div>
  );
}
