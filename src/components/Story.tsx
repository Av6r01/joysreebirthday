import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { useGift } from '../context/GiftContext';

export function Story() {
  const { gift } = useGift();
  return (
    <section className="story-section section-pad" id="story">
      <div className="story-copy">
        <span className="eyebrow">A NOTE FOR YOU</span>
        <h2>আজকের দিনটা<br /><em>তোমার</em></h2>
        <div className="birthday-copy-paragraphs">{gift.intro.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        <div className="handwritten">শুভ {gift.age.toLocaleString('bn-BD')}তম জন্মদিন <span>✳</span></div>
      </div>
      <motion.div className="story-stamp" initial={{ rotate: -14, scale: 0.8, opacity: 0 }} whileInView={{ rotate: 7, scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, type: 'spring' }}>
        <div className="stamp-inner"><span>আজকের দিন</span><b>শুধু</b><span>আনন্দের জন্য</span><i>✳</i></div>
      </motion.div>
      <div className="story-footnote">Notun bochor · new memories · endless possibilities</div>
    </section>
  );
}

export function Reasons() {
  const { gift } = useGift();
  const symbols = ['✳', '✦', '❋', '☼', '✧'];
  return (
    <section className="reasons-section section-pad" id="reasons">
      <SectionTitle kicker="FIVE THINGS TO CELEBRATE" title="নিজের মতো সুন্দরভাবে এগিয়ে চলো" description="Nijer interests, chhoto chhoto efforts, ar every little progress celebrate koro." />
      <div className="reason-grid">
        {gift.reasons.slice(0, 5).map((reason, index) => <motion.div className="reason-card" key={`${index}-${reason}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }} whileHover={{ y: -8, rotate: index % 2 ? 1 : -1 }}>
          <span className="reason-index">০{(index + 1).toLocaleString('bn-BD')}</span><span className="reason-symbol">{symbols[index % symbols.length]}</span><p>{reason}</p><span className="reason-tiny">একটি ভালো দিক</span>
        </motion.div>)}
      </div>
    </section>
  );
}
