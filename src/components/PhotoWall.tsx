import { motion } from 'framer-motion';
import { Camera, Move } from 'lucide-react';
import { useGift } from '../context/GiftContext';
import { SectionTitle } from './SectionTitle';

const tilts = [-7, 4, -3, 6, -5, 3, -2, 7, -4, 5];
const tags = ['একটি মুহূর্ত', 'সুন্দর দিন', 'ছবির স্মৃতি', 'আনন্দের সময়', 'পুরোনো ছবি', 'ছোট্ট স্মৃতি', 'একটি দৃশ্য', 'ভালো সময়', 'অ্যালবামের পাতা', 'জন্মদিন'];

export function PhotoWall() {
  const { gift, mediaUrls } = useGift();
  if (!gift.photos.length) return null;
  return <section className="photo-wall-section section-pad" id="photo-wall"><SectionTitle kicker="ছবির অ্যালবাম" title="কিছু পুরোনো ছবি" description="ছবিগুলো দেখো এবং পরিচিত মুহূর্তগুলো মনে করো।" /><div className="photo-wall-hint"><Move size={14} /> ছবিগুলো সাজিয়ে দেখো</div><div className="photo-wall">
    {gift.photos.slice(0, 10).map((photo, index) => { const src = photo.src || mediaUrls[photo.id]; return <motion.div key={photo.id} className="wall-photo" drag dragMomentum={false} dragElastic={0.14} initial={{ opacity: 0, scale: .85, rotate: tilts[index % tilts.length] }} animate={{ opacity: 1, scale: 1, rotate: tilts[index % tilts.length] }} viewport={{ once: true }} whileHover={{ scale: 1.05, zIndex: 8 }} >
      <div className="wall-tape" /><div className="wall-photo-image">{src ? <img src={src} alt={photo.alt || photo.caption} loading="lazy" draggable={false} /> : <Camera />}</div><span>{photo.caption || tags[index % tags.length]}</span><small>{tags[index % tags.length]}</small>
    </motion.div>; })}
  </div></section>;
}
