import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useGift } from '../context/GiftContext';

function getCountdown(date: string) {
  const now = new Date();
  const target = new Date(`${date || '2027-01-15'}T00:00:00`);
  if (Number.isNaN(target.getTime())) return 'THE CELEBRATION STARTS NOW';
  if (target.getFullYear() < now.getFullYear() || target.toDateString() === now.toDateString()) return 'TODAY IS THE DAY';
  let next = target;
  if (target < now) next = new Date(now.getFullYear() + 1, target.getMonth(), target.getDate());
  const days = Math.ceil((next.getTime() - now.getTime()) / 86400000);
  return `${days} DAY${days === 1 ? '' : 'S'} TO THE BIG DAY`;
}

export function CurtainIntro() {
  const { gift } = useGift();
  const [visible, setVisible] = useState(() => {
    try { return !sessionStorage.getItem('birthday-intro-dismissed'); }
    catch { return true; }
  });
  const open = () => {
    sessionStorage.setItem('birthday-intro-dismissed', '1');
    setVisible(false);
  };
  return <AnimatePresence>
    {visible && <motion.div className="curtain-intro" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55 }}>
      <div className="theatre-frame"><span className="theatre-label">A PRIVATE LITTLE SHOW</span><motion.div className="curtain curtain-left" animate={{ x: '-104%' }} transition={{ delay: .35, duration: 1.4, ease: [0.76, 0, 0.24, 1] }} /><motion.div className="curtain curtain-right" animate={{ x: '104%' }} transition={{ delay: .35, duration: 1.4, ease: [0.76, 0, 0.24, 1] }} />
        <div className="curtain-copy"><span className="eyebrow">{gift.eyebrow}</span><p className="curtain-script">The day is almost here</p><h1>Welcome to<br /><em>{gift.recipient}’s</em><br />birthday show.</h1><div className="curtain-countdown">{getCountdown(gift.birthday)}</div><button className="curtain-open" onClick={open}>Open the curtains <ArrowRight size={16} /></button><small><Sparkles size={11} /> MADE WITH A LITTLE EXTRA LOVE</small></div>
        <button className="curtain-skip" onClick={open}>Skip intro</button><div className="curtain-bottom">DOORS OPEN WHEN YOU ARE READY · {new Date().getFullYear()}</div>
      </div>
    </motion.div>}
  </AnimatePresence>;
}
