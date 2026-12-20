import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useGift } from '../context/GiftContext';
import { SectionTitle } from './SectionTitle';

function VideoTile({ src, poster, caption }: { src: string; poster?: string; caption: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <motion.div className="video-tile" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      {playing ? (
        <video src={src} poster={poster} controls playsInline autoPlay muted={false} className="video-tile-player" />
      ) : (
        <button type="button" className="video-tile-poster" onClick={() => setPlaying(true)} aria-label={`Play: ${caption}`}>
          {poster ? <img src={poster} alt={caption} loading="lazy" /> : <div className="photo-loading" />}
          <span className="video-play-badge"><Play size={22} /></span>
        </button>
      )}
      <span className="video-caption">{caption}</span>
    </motion.div>
  );
}

export function VideoGallery() {
  const { gift } = useGift();
  if (!gift.videos.length && !gift.highlightReelSrc) return null;
  return (
    <section className="video-gallery-section section-pad" id="videos">
      <SectionTitle kicker="A LITTLE VIDEO FOR YOU" title="Moments in motion" description="A short, silent memory reel, plus a small gallery of clips. Tap any thumbnail to play." />
      {gift.highlightReelSrc ? (
        <div className="video-feature">
          <VideoTile src={gift.highlightReelSrc} caption="স্মৃতির রিল" />
        </div>
      ) : null}
      {gift.videos.length ? (
        <div className="video-grid">
          {gift.videos.map(video => (
            <VideoTile key={video.id} src={video.src ?? ''} poster={video.poster} caption={video.caption} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
