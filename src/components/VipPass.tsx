import { useState } from 'react';
import { motion } from 'framer-motion';
import { Ticket, Star } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function VipPass() {
  const { gift } = useGift();
  const [back, setBack] = useState(false);
  return <section className="vip-section section-pad"><div className="vip-heading"><span className="eyebrow">BIRTHDAY VIP PASS</span><h2>আজকের দিনটি<br /><em>আনন্দে কাটুক।</em></h2><p>Tap the card to flip it.</p></div><button type="button" className="vip-card-wrap" onClick={() => setBack(value => !value)} aria-label="Flip birthday pass"><motion.div className="vip-card" animate={{ rotateY: back ? 180 : 0 }} transition={{ duration: .65, type: 'spring', stiffness: 90, damping: 14 }}>
      <div className="vip-face vip-front"><div className="vip-top"><Ticket size={18} /><span>Birthday Guest</span><Star size={15} /></div><div className="vip-main"><span>Today's Celebration</span><h3>{gift.recipient}</h3><b>শুভ জন্মদিন</b></div><div className="vip-bottom"><span>New year · New possibilities</span><strong>VIP Pass <i>✳</i></strong></div><div className="vip-hole" /></div>
      <div className="vip-face vip-back"><span>With warm wishes</span><h3>Here's to every<br />beautiful experience.</h3><p>নতুন অভিজ্ঞতা, আনন্দ, শেখা, ভালো সময় এবং সুন্দর সম্ভাবনায় ভরে উঠুক তোমার নতুন বছর।</p><b>শুভ {gift.age.toLocaleString('bn-BD')}তম জন্মদিন</b><div className="vip-barcode">▥ ▥▥ ▥ ▥▥▥ ▥ ▥ ▥▥</div></div>
    </motion.div></button><span className="vip-hint">✦ Tap to flip ✦</span></section>;
}
