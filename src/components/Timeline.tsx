import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { useGift } from '../context/GiftContext';

export function Timeline() {
  const { gift } = useGift();
  return (
    <section className="timeline-section section-pad">
      <SectionTitle kicker="THREE LITTLE CHAPTERS" title="আজ থেকে আগামী দিনের পথে" description="Purono memories, ajker celebration, ar samne opekkha kore thaka new experiences." />
      <div className="timeline-list">
        {gift.memories.map((item, index) => <motion.article className="timeline-item" key={`${item.year}-${index}`} initial={{ opacity: 0, x: index % 2 ? 30 : -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65 }}>
          <span className="timeline-dot">0{index + 1}</span><div className="timeline-card"><span>{item.year}</span><h3>{item.title}</h3><p>{item.text}</p></div><div className="timeline-side-mark">✳</div>
        </motion.article>)}
      </div>
    </section>
  );
}
