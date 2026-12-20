import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { useGift } from '../context/GiftContext';

export function VideoGallery() {
  const { gift } = useGift();
  if (!gift.videos.length && !gift.highlightReelSrc) return null;
  return (
    <section className="video-gallery-section section-pad" id="videos">
      <SectionTitle kicker="ছবির পাশাপাশি কিছু ভিডিও" title="কিছু নীরব মুহূর্ত" description="ভিডিওগুলো নিজে play করলে দেখা যাবে। কোনো ভিডিও নিজে থেকে চালু হবে না।" />
      {gift.highlightReelSrc && <motion.div className="highlight-reel-card" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65 }}>
        <div className="highlight-reel-copy"><span className="eyebrow">ছোট্ট হাইলাইট রিল</span><h3>কিছু মুহূর্ত, একসঙ্গে</h3><p>এই ছোট্ট ভিডিওটি সাতটি ক্লিপ থেকে তৈরি। মূল ক্লিপগুলোর মতো এটিও নীরব।</p></div>
        <video className="highlight-reel-player" controls playsInline preload="none" poster={gift.highlightReelPoster}>
          <source src={gift.highlightReelSrc} type="video/mp4" />
          তোমার ব্রাউজার এই ভিডিও চালাতে পারছে না।
        </video>
      </motion.div>}
      <div className="video-gallery-grid">
        {gift.videos.map((video, index) => <motion.article className="video-gallery-card" key={video.id} initial={{ opacity: 0, y: 28, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.55, delay: Math.min(index * 0.07, 0.35) }} whileHover={{ y: -7, scale: 1.015 }}>
          <video controls playsInline preload="none" poster={video.posterSrc}>
            <source src={video.src} type="video/mp4" />
            তোমার ব্রাউজার এই ভিডিও চালাতে পারছে না।
          </video>
          <div className="video-gallery-caption"><span>ভিডিও {String(index + 1).padStart(2, '0')}</span><b>{video.caption}</b></div>
        </motion.article>)}
      </div>
    </section>
  );
}
