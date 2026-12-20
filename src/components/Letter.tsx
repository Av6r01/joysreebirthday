import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function Letter() {
  const { gift } = useGift();
  const [open, setOpen] = useState(false);
  const paragraphs = gift.letter.split('\n\n');
  const envelopePreview = paragraphs[0]?.trim() === 'জয়শ্রী,' ? paragraphs[1] : paragraphs[0];
  return (
    <section className="letter-section section-pad" id="letter">
      <div className="letter-heading"><span className="eyebrow">A LETTER FOR YOU</span><h2>{gift.letterTitle}</h2><p>Mon theke lekha kichu kotha, shudhu tomar jonno.</p></div>
      <motion.button type="button" className={open ? 'envelope is-open' : 'envelope'} onClick={() => setOpen(value => !value)} whileHover={{ y: -5 }} aria-label={open ? 'Close the letter' : 'Open the letter'}>
        <div className="envelope-back" /><div className="envelope-paper"><span>প্রিয় {gift.recipient},</span><p>{envelopePreview}</p><b>শুভেচ্ছাসহ</b></div><div className="envelope-flap" /><div className="envelope-seal"><MailOpen size={22} /></div>
      </motion.button>
      <button type="button" className="letter-open-button" onClick={() => setOpen(value => !value)}><MailOpen size={16} /> {open ? 'Close letter' : 'Read the full letter'}</button>
      <AnimatePresence>{open && <motion.div className="letter-mobile-copy letter-full-copy" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</motion.div>}</AnimatePresence>
    </section>
  );
}
