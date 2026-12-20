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
      <SectionTitle kicker="A MESSAGE, JUST BECAUSE" title="A tiny conversation" description="Imagine this arriving from someone who is very glad you exist." />
      <div className="chat-phone" key={replayKey}>
        <div className="chat-status"><span>9:41</span><span>●●● ▰</span></div>
        <div className="chat-person"><div className="chat-avatar">{gift.recipient.charAt(0).toUpperCase()}</div><div><b>{gift.recipient}</b><span>birthday VIP · today</span></div><i>♡</i></div>
        <div className="chat-date">TODAY, A VERY GOOD DAY</div>
        {gift.chatMessages.map((message, index) => <motion.div key={`${message}-${index}`} className={`chat-bubble ${index % 3 === 2 ? 'bubble-soft' : ''}`} initial={{ opacity: 0, y: 12, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.23, duration: 0.5 }}>{message}<span>{index === gift.chatMessages.length - 1 ? '♡♡' : '9:41'}</span></motion.div>)}
        <div className="chat-reaction">♡</div>
        <div className="chat-input-mock"><span>iMessage</span><i>↑</i></div>
      </div>
      <button className="chat-replay" onClick={() => setReplayKey(value => value + 1)}><RotateCw size={14} /> Replay this little conversation</button>
    </section>
  );
}
