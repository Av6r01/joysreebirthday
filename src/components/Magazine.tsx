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
  return <section className="magazine-section section-pad" id="magazine"><div className="magazine-heading"><span className="eyebrow">THE BIRTHDAY ISSUE</span><h2>One day.<br /><em>All about you.</em></h2><p>Because some people deserve a cover story.</p></div><motion.div className={`magazine-cover ${landscape ? 'is-landscape' : ''}`} layout>
      {src ? <img src={src} alt={photo?.alt || photo?.caption} /> : <div className="magazine-placeholder"><span>YOUR PHOTO<br />HERE</span></div>}
      <div className="magazine-veil" /><div className="magazine-masthead">THE GOOD<br />LIFE <i>MAGAZINE</i></div><span className="magazine-date">THE BIRTHDAY ISSUE · {gift.birthday ? new Date(`${gift.birthday}T00:00:00`).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }).toUpperCase() : 'SPECIAL EDITION'}</span><h3>HAPPY<br /><em>BIRTHDAY</em></h3><span className="magazine-recipient">A SPECIAL EDITION FOR {gift.recipient.toUpperCase()}</span><div className="magazine-side-note">A YEAR OF<br />NEW STORIES<br /><b>✳</b></div><span className="magazine-bottom">MADE FOR YOU · VOL. 01</span>
    </motion.div><div className="magazine-controls"><button onClick={() => shift(-1)} disabled={index === 0}><ArrowLeft size={15} /> Previous photo</button><button onClick={() => setLandscape(value => !value)}><RotateCw size={15} /> {landscape ? 'Portrait view' : 'Wide view'}</button><button onClick={() => shift(1)} disabled={!gift.photos.length || index >= gift.photos.length - 1}>Next photo <ArrowRight size={15} /></button></div></section>;
}
