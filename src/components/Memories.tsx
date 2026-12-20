import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Camera, ArrowUpRight } from 'lucide-react';
import { useGift } from '../context/GiftContext';
import { SectionTitle } from './SectionTitle';

const shapes = ['photo-tall', 'photo-wide', 'photo-square', 'photo-tall-alt', 'photo-wide-alt', 'photo-square-alt'];

export function Memories() {
  const { gift, mediaUrls } = useGift();
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <section className="memories-section section-pad" id="memories">
      <SectionTitle kicker="A FEW FRAMES FROM THE STORY" title="Little moments, big feelings" description="The kind of memories that deserve their own little corner." />
      {gift.photos.length ? <div className="photo-grid">
        {gift.photos.map((photo, index) => {
          const src = photo.src || mediaUrls[photo.id];
          return <motion.button className={`photo-card ${shapes[index % shapes.length]}`} key={photo.id} onClick={() => setSelected(photo.id)} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
            {src ? <img src={src} alt={photo.alt || photo.caption} loading="lazy" /> : <div className="photo-loading"><Camera /></div>}
            <span className="photo-caption">{photo.caption || 'A moment to remember'} <ArrowUpRight size={14} /></span>
          </motion.button>;
        })}
      </div> : <div className="empty-gallery"><div className="empty-film"><span>YOUR</span><b>memories</b><span>GO HERE</span><i>✳</i></div><div><h3>This little gallery is waiting for your photos.</h3><p>Add your favourite moments in the Edit Studio. They will appear here as a real photo gallery.</p><a href="/edit" className="underlined-link">Add photos <ArrowUpRight size={14} /></a></div></div>}
      <AnimatePresence>
        {selected && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
          <button aria-label="Close photo" className="lightbox-close"><X /></button>
          {(() => { const photo = gift.photos.find(item => item.id === selected); const src = photo?.src || mediaUrls[selected]; return src ? <motion.img src={src} alt={photo?.alt || photo?.caption} initial={{ scale: 0.92 }} animate={{ scale: 1 }} onClick={(event: MouseEvent<HTMLImageElement>) => event.stopPropagation()} /> : null; })()}
          <span>{gift.photos.find(item => item.id === selected)?.caption}</span>
        </motion.div>}
      </AnimatePresence>
    </section>
  );
}
