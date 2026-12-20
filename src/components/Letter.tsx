import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function Letter() {
  const { gift } = useGift();
  const [open, setOpen] = useState(false);
  return (
    <section className="letter-section section-pad" id="letter">
      <div className="letter-heading"><span className="eyebrow">SOMETHING FROM THE HEART</span><h2>{gift.letterTitle.split(' ').slice(0, -1).join(' ')} <em>{gift.letterTitle.split(' ').slice(-1)}</em></h2><p>There are some things better said in a letter.</p></div>
      <motion.button className={open ? 'envelope is-open' : 'envelope'} onClick={() => setOpen(value => !value)} whileHover={{ y: -5 }} aria-label={open ? 'Close the letter' : 'Open the letter'}>
        <div className="envelope-back" /><div className="envelope-paper"><span>DEAR {gift.recipient.toUpperCase()},</span><p>{gift.letter}</p><b>With lots of love, <Heart size={13} fill="currentColor" /></b></div><div className="envelope-flap" /><div className="envelope-seal"><Heart fill="currentColor" size={22} /></div>
      </motion.button>
      <button className="letter-open-button" onClick={() => setOpen(value => !value)}><MailOpen size={16} /> {open ? 'Fold it back up' : 'Open your letter'}</button>
      <AnimatePresence>{open && <motion.p className="letter-mobile-copy" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{gift.letter}</motion.p>}</AnimatePresence>
      <span className="letter-signoff">always cheering for you <i>♡</i></span>
    </section>
  );
}
