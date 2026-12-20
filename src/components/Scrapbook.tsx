import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Flower2, Sparkles } from 'lucide-react';
import { useGift } from '../context/GiftContext';

type TurnDirection = 'next' | 'previous';

const pageVariants = {
  enter: (direction: TurnDirection) => ({
    opacity: 0,
    x: direction === 'next' ? 52 : -52,
    rotateY: direction === 'next' ? -19 : 19,
    scale: 0.975
  }),
  center: { opacity: 1, x: 0, rotateY: 0, scale: 1 },
  exit: (direction: TurnDirection) => ({
    opacity: 0,
    x: direction === 'next' ? -38 : 38,
    rotateY: direction === 'next' ? 16 : -16,
    scale: 0.985
  })
};

export function Scrapbook() {
  const { gift, mediaUrls } = useGift();
  const [bookState, setBookState] = useState<{ page: number; direction: TurnDirection }>({ page: 0, direction: 'next' });
  const page = bookState.page;
  const direction = bookState.direction;
  const [imageFailed, setImageFailed] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const notes = gift.notes;
  const photo = gift.photos.length ? gift.photos[page % gift.photos.length] : undefined;
  const src = photo ? (photo.src || mediaUrls[photo.id]) : undefined;
  const note = notes[page];

  useEffect(() => {
    setBookState(current => ({ ...current, page: Math.max(0, Math.min(notes.length - 1, current.page)) }));
  }, [notes.length]);

  useEffect(() => setImageFailed(false), [src]);

  const goToPage = useCallback((target: number, turn: TurnDirection) => {
    if (notes.length === 0) return;
    setBookState(current => {
      const safeTarget = Math.max(0, Math.min(notes.length - 1, target));
      return safeTarget === current.page ? current : { page: safeTarget, direction: turn };
    });
  }, [notes.length]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'PageDown') {
      event.preventDefault();
      goToPage(page + 1, 'next');
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      goToPage(page - 1, 'previous');
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToPage(0, 'previous');
    } else if (event.key === 'End') {
      event.preventDefault();
      goToPage(notes.length - 1, 'next');
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartX.current;
    const end = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (start === null || typeof end !== 'number') return;
    const delta = end - start;
    if (Math.abs(delta) < 48) return;
    goToPage(page + (delta < 0 ? 1 : -1), delta < 0 ? 'next' : 'previous');
  };

  if (!note || notes.length === 0) return null;

  return <section className="scrapbook-section section-pad" id="scrapbook">
    <div className="scrapbook-heading">
      <span className="eyebrow">A LITTLE BOOK OF WISHES · ছয়টি ছোট্ট নোট</span>
      <h2>জন্মদিনের জন্য<br /><em>কিছু কথা</em></h2>
      <p>প্রতিটি পাতায় বাংলা অনুভূতি, English wishes আর Banglish-এর মিষ্টি ছোঁয়া—একসঙ্গে, সুন্দর করে।</p>
    </div>
    <div className="scrapbook-stage" onKeyDown={handleKeyDown} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} tabIndex={0} role="group" aria-roledescription="interactive note book" aria-label={`জন্মদিনের ছয়টি নোট। বর্তমানে ${page + 1} নম্বর নোট। Arrow keys বা swipe করে পাতা বদলাও।`}>
      <div className="book-shadow" />
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          className="scrapbook-book"
          key={page}
          custom={direction}
          variants={pageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: 'preserve-3d', transformOrigin: direction === 'next' ? 'left center' : 'right center', perspective: 1500 }}
          aria-live="polite"
        >
          <div className="book-page book-page-left">
            <div className="book-topline"><span className="book-label">{note.label || `NOTE ${String(page + 1).padStart(2, '0')}`}</span><Sparkles size={15} aria-hidden="true" /></div>
            <div className="book-doodle" aria-hidden="true">{note.sticker || '✳'}</div>
            <h3>{note.title}</h3>
            <div className="book-language-copy">
              <div className="book-language-row bangla-row"><span>বাংলা</span><p className="book-note-bangla">{note.text}</p></div>
              {note.english && <div className="book-language-row english-row"><span>ENGLISH</span><p className="book-note-english" lang="en">{note.english}</p></div>}
              {note.banglish && <div className="book-language-row banglish-row"><span>BANGLISH</span><p className="book-note-banglish" lang="en-Latn">{note.banglish}</p></div>}
            </div>
            <span className="book-page-number">{String(page + 1).padStart(2, '0')}</span>
            <span className="book-washi" />
          </div>
          <div className="book-page book-page-right">
            {src && !imageFailed ? <img src={src} alt={photo?.alt || photo?.caption || 'Birthday memory'} loading="eager" onError={() => setImageFailed(true)} /> : <div className="book-placeholder"><Flower2 size={42} /><span>{imageFailed ? 'ছবিটি পাওয়া যায়নি' : 'A page for a memory'}<br />একটি স্মৃতির পাতা</span></div>}
            <div className="book-photo-caption">{photo?.caption || 'একটি সুন্দর স্মৃতি · A little memory'}</div>
            <span className="book-page-number">{String(page + 1).padStart(2, '0')}</span>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="scrapbook-controls">
        <button type="button" className="book-control-button" onClick={() => goToPage(page - 1, 'previous')} disabled={page === 0} aria-label="আগের নোট / Previous note"><ChevronLeft size={17} /><span>আগের নোট</span><small>Previous</small></button>
        <div className="book-count" aria-live="polite" aria-atomic="true"><strong>{String(page + 1).padStart(2, '0')}</strong><i>/</i><span>{String(notes.length).padStart(2, '0')}</span></div>
        <button type="button" className="book-control-button" onClick={() => goToPage(page + 1, 'next')} disabled={page >= notes.length - 1} aria-label="পরের নোট / Next note"><span>পরের নোট</span><small>Next</small><ChevronRight size={17} /></button>
      </div>
      <div className="scrapbook-progress" role="progressbar" aria-label="Note book progress" aria-valuemin={1} aria-valuemax={notes.length} aria-valuenow={page + 1}><span style={{ width: `${((page + 1) / notes.length) * 100}%` }} /></div>
      <div className="scrapbook-dots" aria-label="Choose a note">
        {notes.map((item, index) => <button type="button" aria-label={`নোট ${index + 1}: ${item.title}`} aria-current={page === index ? 'step' : undefined} key={`${item.label}-${index}`} className={page === index ? 'active' : ''} onClick={() => goToPage(index, index > page ? 'next' : 'previous')}><span /></button>)}
      </div>
      <p className="book-keyboard-hint">পাতা উল্টাতে SWIPE করো · Arrow keys ব্যবহার করো · DOTS-এ চাপ দাও</p>
    </div>
    <div className="scrapbook-side-note">প্রতিটি নতুন দিন নিয়ে আসুক নতুন সম্ভাবনা। <span>One page at a time · Notun golpo, notun shopno.</span></div>
  </section>;
}
