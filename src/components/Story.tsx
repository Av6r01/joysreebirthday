import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { useGift } from '../context/GiftContext';

export function Story() {
  const { gift } = useGift();
  return (
    <section className="story-section section-pad" id="story">
      <div className="story-copy">
        <span className="eyebrow">A NOTE BEFORE WE BEGIN</span>
        <h2>Some people make<br /><em>life feel lighter.</em></h2>
        <p>{gift.intro}</p>
        <div className="handwritten">and you are one of them. <span>♡</span></div>
      </div>
      <motion.div className="story-stamp" initial={{ rotate: -14, scale: 0.8, opacity: 0 }} whileInView={{ rotate: 7, scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, type: 'spring' }}>
        <div className="stamp-inner"><span>THE WORLD</span><b>is better</b><span>WITH YOU IN IT</span><i>✳</i></div>
      </motion.div>
      <div className="story-footnote">A VERY IMPORTANT PERSON<br />DESERVES A VERY IMPORTANT DAY</div>
    </section>
  );
}

export function Reasons() {
  const { gift } = useGift();
  const symbols = ['✳', '♡', '✦', '❋', '∞'];
  return (
    <section className="reasons-section section-pad" id="reasons">
      <SectionTitle kicker="A SHORT LIST, REALLY" title="Reasons you are a favourite" description="Tap a card. There is always one more reason." />
      <div className="reason-grid">
        {gift.reasons.slice(0, 8).map((reason, index) => <motion.div className="reason-card" key={`${index}-${reason}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }} whileHover={{ y: -8, rotate: index % 2 ? 1 : -1 }}>
          <span className="reason-index">0{index + 1}</span><span className="reason-symbol">{symbols[index % symbols.length]}</span><p>{reason}</p><span className="reason-tiny">A THING WE LOVE</span>
        </motion.div>)}
      </div>
    </section>
  );
}
