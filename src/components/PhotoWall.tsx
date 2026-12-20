import { motion } from 'framer-motion';
import { Camera, Move } from 'lucide-react';
import { useGift } from '../context/GiftContext';
import { SectionTitle } from './SectionTitle';

const tilts = [-7, 4, -3, 6, -5, 3, -2, 7, -4, 5];
const tags = ['A favourite', 'Sunshine', 'This smile', 'Golden hour', 'My person', 'Little joy', 'Always you', 'A good day', 'The best', 'Forever mood'];

export function PhotoWall() {
  const { gift, mediaUrls } = useGift();
  if (!gift.photos.length) return null;
  return <section className="photo-wall-section section-pad" id="photo-wall"><SectionTitle kicker="THE LITTLE THINGS WE KEEP" title="Pinned to the heart" description="Move the photographs around. Every frame has its own place." /><div className="photo-wall-hint"><Move size={14} /> DRAG THE PHOTOS AROUND</div><div className="photo-wall">
    {gift.photos.slice(0, 10).map((photo, index) => { const src = photo.src || mediaUrls[photo.id]; return <motion.div key={photo.id} className="wall-photo" drag dragMomentum={false} dragElastic={0.14} initial={{ opacity: 0, scale: .85, rotate: tilts[index % tilts.length] }} animate={{ opacity: 1, scale: 1, rotate: tilts[index % tilts.length] }} viewport={{ once: true }} whileHover={{ scale: 1.05, zIndex: 8 }} >
      <div className="wall-tape" /><div className="wall-photo-image">{src ? <img src={src} alt={photo.alt || photo.caption} draggable={false} /> : <Camera />}</div><span>{photo.caption || tags[index % tags.length]}</span><small>{tags[index % tags.length]}</small>
    </motion.div>; })}
  </div></section>;
}
