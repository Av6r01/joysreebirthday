import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Camera, ArrowUpRight } from 'lucide-react';
import { useGift } from '../context/GiftContext';
import { SectionTitle } from './SectionTitle';

const shapes = ['photo-tall', 'photo-wide', 'photo-square', 'photo-tall-alt', 'photo-wide-alt', 'photo-square-alt'];

export function Memories() {
  const { gift, mediaUrls } = useGift();
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <section className="memories-section section-pad" id="memories">
      <SectionTitle kicker="স্মৃতির পাতায় ছোট্ট বিরতি" title={gift.memoryIntroTitle} description={gift.memoryIntro} />
      {gift.photos.length ? <div className="photo-grid">
        {gift.photos.map((photo, index) => {
          const src = photo.src || mediaUrls[photo.id];
          return <motion.button type="button" className={`photo-card ${shapes[index % shapes.length]} ${photo.isOptional ? 'photo-card-optional' : ''}`} key={photo.id} onClick={() => setSelected(photo.id)} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
            {src ? <img src={src} alt={photo.alt || photo.caption} loading="lazy" /> : <div className="photo-loading"><Camera /></div>}
            <span className="photo-caption">{photo.caption || 'একটি পুরোনো মুহূর্ত'} <ArrowUpRight size={14} /></span>
          </motion.button>;
        })}
      </div> : <div className="empty-gallery"><div className="empty-film"><span>তোমার</span><b>অ্যালবাম</b><span>এখানে</span><i>✳</i></div><div><h3>এই অ্যালবামে ছবিগুলো সাজানো হবে।</h3><p>এই অ্যালবামের জন্য কোনো ছবি রাখা হয়নি।</p></div></div>}
      <AnimatePresence>
        {selected && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="ছবির বড় দৃশ্য" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
          <button type="button" aria-label="ছবি বন্ধ করো" className="lightbox-close" onClick={(event) => { event.stopPropagation(); setSelected(null); }}><X /></button>
          {(() => { const photo = gift.photos.find(item => item.id === selected); const src = photo?.src || mediaUrls[selected]; return src ? <motion.img src={src} alt={photo?.alt || photo?.caption} initial={{ scale: 0.92 }} animate={{ scale: 1 }} onClick={(event: MouseEvent<HTMLImageElement>) => event.stopPropagation()} /> : null; })()}
          <span>{gift.photos.find(item => item.id === selected)?.caption}</span>
        </motion.div>}
      </AnimatePresence>
    </section>
  );
}
