import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Flower2 } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function Scrapbook() {
  const { gift, mediaUrls } = useGift();
  const [page, setPage] = useState(0);
  const notes = gift.notes;
  const note = notes[page];
  const photo = gift.photos[page % Math.max(gift.photos.length, 1)];
  const src = photo ? (photo.src || mediaUrls[photo.id]) : undefined;
  if (!note) return null;
  return <section className="scrapbook-section section-pad" id="scrapbook">
    <div className="scrapbook-heading"><span className="eyebrow">ছয়টি ছোট্ট নোট</span><h2>জন্মদিনের জন্য<br /><em>কিছু কথা</em></h2><p>প্রতিটি পাতায় একটি শুভকামনা।</p></div>
    <div className="scrapbook-stage"><div className="book-shadow" /><motion.div className="scrapbook-book" key={page} initial={{ rotateY: -12, opacity: .4, x: 28 }} animate={{ rotateY: 0, opacity: 1, x: 0 }} transition={{ duration: .48 }}>
      <div className="book-page book-page-left"><span className="book-label">{note.label}</span><div className="book-doodle">{note.sticker}</div><h3>{note.title}</h3><p>{note.text}</p><span className="book-page-number">{String(page + 1).padStart(2, '0')}</span><span className="book-washi" /></div>
      <div className="book-page book-page-right">{src ? <img src={src} alt={photo?.alt || photo?.caption} loading="lazy" /> : <div className="book-placeholder"><Flower2 size={42} /><span>ছবির জন্য<br />একটি পাতা</span></div>}<div className="book-photo-caption">{photo?.caption || 'জন্মদিনের অ্যালবাম'}</div><span className="book-page-number">{String(page + 1).padStart(2, '0')}</span></div>
    </motion.div><div className="scrapbook-controls"><button type="button" onClick={() => setPage(value => Math.max(0, value - 1))} disabled={page === 0}><ChevronLeft size={16} /> আগের নোট</button><span>{page + 1} <i>/</i> {notes.length}</span><button type="button" onClick={() => setPage(value => Math.min(notes.length - 1, value + 1))} disabled={page === notes.length - 1}>পরের নোট <ChevronRight size={16} /></button></div><div className="scrapbook-dots">{notes.map((_, index) => <button type="button" aria-label={`নোট ${index + 1} দেখো`} key={index} className={page === index ? 'active' : ''} onClick={() => setPage(index)} />)}</div></div>
    <div className="scrapbook-side-note">প্রতিটি নতুন দিন নিয়ে আসুক নতুন সম্ভাবনা।</div>
  </section>;
}
