import { motion } from 'framer-motion';

export function SectionTitle({ kicker, title, description }: { kicker: string; title: string; description?: string }) {
  return (
    <motion.div className="section-heading" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}>
      <span className="eyebrow">{kicker}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="heading-flourish" aria-hidden="true">✳</span>
    </motion.div>
  );
}
