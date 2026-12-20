import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { useGift } from '../context/GiftContext';

export function Chat() {
  const { gift } = useGift();
  const [replayKey, setReplayKey] = useState(0);
  return (
    <section className="chat-section section-pad">
      <SectionTitle kicker="চারটি ছোট্ট বার্তা" title="জন্মদিনের কিছু শুভেচ্ছা" description="আজকের দিন এবং তোমার আগামী দিনের জন্য কয়েকটি কথা।" />
      <div className="chat-phone message-card-list" key={replayKey}>
        <div className="chat-person"><div className="chat-avatar">✳</div><div><b>জন্মদিনের শুভেচ্ছা</b><span>{gift.recipient}</span></div><i>✦</i></div>
        {gift.chatMessages.slice(0, 4).map((message, index) => <motion.div key={`${message}-${index}`} className={`chat-bubble ${index % 2 ? 'bubble-soft' : ''}`} initial={{ opacity: 0, y: 12, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.16, duration: 0.5 }}>{message}</motion.div>)}
      </div>
      <button type="button" className="chat-replay" onClick={() => setReplayKey(value => value + 1)}><RotateCw size={14} /> বার্তাগুলো আবার দেখো</button>
    </section>
  );
}
