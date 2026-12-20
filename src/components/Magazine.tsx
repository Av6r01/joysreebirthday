import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCw } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function Magazine() {
  const { gift, mediaUrls } = useGift();
  const [index, setIndex] = useState(0);
  const [landscape, setLandscape] = useState(false);
  const photo = gift.photos[index % Math.max(gift.photos.length, 1)];
  const src = photo ? (photo.src || mediaUrls[photo.id]) : undefined;
  const shift = (direction: number) => setIndex(value => Math.max(0, Math.min(Math.max(gift.photos.length - 1, 0), value + direction)));
  return <section className="magazine-section section-pad" id="magazine"><div className="magazine-heading"><span className="eyebrow">BIRTHDAY EDITION</span><h2>একটি দিন।<br /><em>অনেক শুভেচ্ছা।</em></h2><p>Ekta chhoto photo feature, made just for this day.</p></div><motion.div className={`magazine-cover ${landscape ? 'is-landscape' : ''}`} layout>
      {src ? <img src={src} alt={photo?.alt || photo?.caption} loading="lazy" /> : <div className="magazine-placeholder"><span>তোমার ছবি<br />এখানে</span></div>}
      <div className="magazine-veil" /><div className="magazine-masthead">জন্মদিন<br /><i>বিশেষ সংখ্যা</i></div><span className="magazine-date">জন্মদিনের বিশেষ সংখ্যা · {gift.birthday ? new Date(`${gift.birthday}T00:00:00`).toLocaleDateString('bn-BD', { month: 'long', year: 'numeric' }) : 'বিশেষ সংখ্যা'}</span><h3>শুভ<br /><em>জন্মদিন</em></h3><span className="magazine-recipient">{gift.recipient.toUpperCase()}-এর জন্য</span><div className="magazine-side-note">নতুন বছর<br />নতুন অভিজ্ঞতা<br /><b>✳</b></div><span className="magazine-bottom">জন্মদিনের অ্যালবাম</span>
    </motion.div><div className="magazine-controls"><button type="button" onClick={() => shift(-1)} disabled={index === 0}><ArrowLeft size={15} /> Previous photo</button><button type="button" onClick={() => setLandscape(value => !value)}><RotateCw size={15} /> {landscape ? 'Portrait view' : 'Wide view'}</button><button type="button" onClick={() => shift(1)} disabled={!gift.photos.length || index >= gift.photos.length - 1}>Next photo <ArrowRight size={15} /></button></div></section>;
}
