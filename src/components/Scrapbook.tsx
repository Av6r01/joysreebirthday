import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Flower2, Heart, Stars } from 'lucide-react';
import { useGift } from '../context/GiftContext';

const notes = [
  { label: 'THE FIRST PAGE', title: 'A story worth keeping', text: 'Not every beautiful thing needs a perfect beginning. Sometimes it just needs the right people in it.', sticker: '✳' },
  { label: 'A LITTLE REMINDER', title: 'You make things brighter', text: 'Even the ordinary days feel like something worth remembering when you are around.', sticker: '♡' },
  { label: 'THE GOOD DAYS', title: 'Collect the small joys', text: 'The long talks, the ridiculous jokes, the spontaneous plans. Keep all of them.', sticker: '✦' },
  { label: 'A NOTE TO SELF', title: 'Look how far you came', text: 'Be proud of the quiet progress too. It counts, even when nobody else sees it.', sticker: '❋' },
  { label: 'MORE TO COME', title: 'There is so much ahead', text: 'New places, new stories, new versions of you. Let the next chapter surprise you.', sticker: '✧' },
  { label: 'A FAVOURITE THING', title: 'Stay a little curious', text: 'Keep finding wonder in small details. The world is still full of firsts.', sticker: '☼' },
  { label: 'A WISH FOR YOU', title: 'Choose what feels like joy', text: 'May you find the courage to chase what matters and the peace to enjoy what you have.', sticker: '♡' },
  { label: 'TO BE CONTINUED', title: 'The best is still unwritten', text: 'This is not the end of the story. It is just a page we wanted you to keep.', sticker: '∞' }
];

export function Scrapbook() {
  const { gift, mediaUrls } = useGift();
  const [page, setPage] = useState(0);
  const note = notes[page];
  const photo = gift.photos[page % Math.max(gift.photos.length, 1)];
  const src = photo ? (photo.src || mediaUrls[photo.id]) : undefined;
  return <section className="scrapbook-section section-pad" id="scrapbook"><div className="scrapbook-heading"><span className="eyebrow">A TINY ALBUM OF GOOD THINGS</span><h2>Pressed flowers &<br /><em>little memories.</em></h2><p>Turn the pages. There is something tucked into each one.</p></div>
    <div className="scrapbook-stage"><div className="book-shadow" /><motion.div className="scrapbook-book" key={page} initial={{ rotateY: -12, opacity: .4, x: 28 }} animate={{ rotateY: 0, opacity: 1, x: 0 }} transition={{ duration: .48 }}>
      <div className="book-page book-page-left"><span className="book-label">{note.label}</span><div className="book-doodle">{note.sticker}</div><h3>{note.title}</h3><p>{note.text}</p><span className="book-page-number">{String(page * 2 + 1).padStart(2, '0')}</span><span className="book-washi" /></div>
      <div className="book-page book-page-right">{src ? <img src={src} alt={photo?.alt || photo?.caption} /> : <div className="book-placeholder"><Flower2 size={42} /><span>YOUR MEMORY<br />GOES HERE</span></div>}<div className="book-photo-caption">{photo?.caption || `${gift.recipient} · a moment to keep`}</div><div className="book-sticker"><Heart size={22} fill="currentColor" /></div><span className="book-page-number">{String(page * 2 + 2).padStart(2, '0')}</span></div>
    </motion.div><div className="scrapbook-controls"><button onClick={() => setPage(value => Math.max(0, value - 1))} disabled={page === 0}><ChevronLeft size={16} /> PREV</button><span>{page + 1} <i>/</i> {notes.length}</span><button onClick={() => setPage(value => Math.min(notes.length - 1, value + 1))} disabled={page === notes.length - 1}>NEXT <ChevronRight size={16} /></button></div><div className="scrapbook-dots">{notes.map((_, index) => <button aria-label={`Open scrapbook page ${index + 1}`} key={index} className={page === index ? 'active' : ''} onClick={() => setPage(index)} />)}</div></div>
    <div className="scrapbook-side-note"><Stars size={17} /> Keep the things that make your heart feel full.</div>
  </section>;
}
