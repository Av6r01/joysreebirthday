import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useGift } from '../context/GiftContext';

function getCountdown(date: string) {
  const now = new Date();
  if (!date) return 'উদযাপন শুরু হোক';
  const target = new Date(`${date}T00:00:00`);
  if (Number.isNaN(target.getTime())) return 'উদযাপন শুরু হোক';
  if (target.toDateString() === now.toDateString()) return 'আজ জন্মদিন';
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const thisYearBirthday = new Date(now.getFullYear(), target.getMonth(), target.getDate());
  if (thisYearBirthday.getTime() === today.getTime()) return 'আজ জন্মদিন';
  const next = thisYearBirthday < today
    ? new Date(now.getFullYear() + 1, target.getMonth(), target.getDate())
    : thisYearBirthday;
  const days = Math.round((next.getTime() - today.getTime()) / 86400000);
  return `${days} দিন বাকি`;
}

export function CurtainIntro() {
  const { gift } = useGift();
  const [visible, setVisible] = useState(() => {
    try { return !sessionStorage.getItem('birthday-intro-dismissed'); }
    catch { return true; }
  });
  const open = () => {
    try { sessionStorage.setItem('birthday-intro-dismissed', '1'); }
    catch { /* Storage can be blocked in private browsing; the intro must still close. */ }
    setVisible(false);
  };
  return <AnimatePresence>
    {visible && <motion.div className="curtain-intro" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55 }}>
      <div className="theatre-frame"><span className="theatre-label">A LITTLE BIRTHDAY SURPRISE</span><motion.div className="curtain curtain-left" animate={{ x: '-104%' }} transition={{ delay: .35, duration: 1.4, ease: [0.76, 0, 0.24, 1] }} /><motion.div className="curtain curtain-right" animate={{ x: '104%' }} transition={{ delay: .35, duration: 1.4, ease: [0.76, 0, 0.24, 1] }} />
        <div className="curtain-copy"><span className="eyebrow">{gift.eyebrow}</span><p className="curtain-script">Ajker din ta tomar</p><h1>স্বাগতম<br /><em>{gift.recipient}</em><br />জন্মদিনের আয়োজনে।</h1><div className="curtain-countdown">{getCountdown(gift.birthday)}</div><button type="button" className="curtain-open" onClick={open}>Enter the surprise <ArrowRight size={16} /></button><small><Sparkles size={11} /> Made with warm wishes</small></div>
        <button type="button" className="curtain-skip" onClick={open}>Skip intro</button><div className="curtain-bottom">Ready when you are · {new Date().getFullYear()}</div>
      </div>
    </motion.div>}
  </AnimatePresence>;
}
