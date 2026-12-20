import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowDown, Sparkles } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function Hero() {
  const { gift, mediaUrls } = useGift();
  const heroPhoto = gift.photos.find(photo => photo.id === 'photo-22') || gift.photos[0];
  const heroPhotoSrc = heroPhoto?.src || (heroPhoto ? mediaUrls[heroPhoto.id] : undefined);
  const [revealed, setRevealed] = useState(false);
  const celebrate = () => {
    setRevealed(true);
    confetti({ particleCount: 95, spread: 78, origin: { y: 0.65 }, scalar: 0.9, disableForReducedMotion: true });
  };
  return (
    <section className="hero-section" id="top">
      <div className="hero-grid" aria-hidden="true" />
      {heroPhotoSrc && <figure className="hero-feature-photo"><img src={heroPhotoSrc} alt={heroPhoto?.alt || heroPhoto?.caption || 'জন্মদিনের একটি ছবি'} fetchPriority="high" /><figcaption>জন্মদিনের অ্যালবাম</figcaption></figure>}
      <motion.span className="hero-star star-one" animate={{ rotate: 360, y: [0, -12, 0] }} transition={{ rotate: { duration: 28, repeat: Infinity, ease: 'linear' }, y: { duration: 4, repeat: Infinity } }}>✳</motion.span>
      <motion.span className="hero-star star-two" animate={{ rotate: -360, scale: [1, 1.12, 1] }} transition={{ rotate: { duration: 24, repeat: Infinity, ease: 'linear' }, scale: { duration: 3, repeat: Infinity } }}>✦</motion.span>
      <motion.div className="hero-balloon balloon-left" animate={{ y: [0, -18, 0], rotate: [-5, 3, -5] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}><span>✧</span></motion.div>
      <motion.div className="hero-balloon balloon-right" animate={{ y: [0, 14, 0], rotate: [5, -4, 5] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}><span>✧</span></motion.div>
      <div className="hero-content">
        <motion.div className="hero-kicker" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}><span />{gift.eyebrow}<span /></motion.div>
        <motion.p className="hero-pretitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>A LITTLE BIRTHDAY SURPRISE</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.45 }}>
          {gift.headline}<br /><em>{gift.recipient}</em><span className="hero-period">।</span>
        </motion.h1>
        <motion.p className="hero-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>{gift.subtitle}</motion.p>
        <motion.p className="hero-opening-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95 }}>{gift.openingNote}</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
          <button type="button" className="primary-button" onClick={celebrate}><Sparkles size={17} /> {revealed ? 'This day is yours' : "Let's Celebrate"}</button>
          <a className="text-button" href="#story">Scroll kore dekho <ArrowDown size={15} /></a>
        </motion.div>
        <AnimatePresence>
          {revealed && <motion.div className="age-reveal" initial={{ opacity: 0, scale: 0.85, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 170, damping: 14 }}>
            <span className="age-number">{gift.age}</span><span className="age-label">বছরের নতুন<br />শুরু</span>
          </motion.div>}
        </AnimatePresence>
        <div className="hero-bottom-note"><span>Scroll to explore</span><div className="scroll-line" /></div>
      </div>
      <div className="hero-decoration decoration-left">শুভেচ্ছা<br /><b>✳</b></div>
      <div className="hero-decoration decoration-right">সামনে থাকুক<br />সুন্দর দিন</div>
    </section>
  );
}
