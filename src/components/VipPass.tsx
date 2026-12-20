import { useState } from 'react';
import { motion } from 'framer-motion';
import { Ticket, Star } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function VipPass() {
  const { gift } = useGift();
  const [back, setBack] = useState(false);
  return <section className="vip-section section-pad"><div className="vip-heading"><span className="eyebrow">AN OFFICIAL CERTIFICATE</span><h2>Lifetime VIP.<br /><em>No expiration.</em></h2><p>Tap the pass to turn it over.</p></div><button className="vip-card-wrap" onClick={() => setBack(value => !value)} aria-label="Flip VIP pass"><motion.div className="vip-card" animate={{ rotateY: back ? 180 : 0 }} transition={{ duration: .65, type: 'spring', stiffness: 90, damping: 14 }}>
      <div className="vip-face vip-front"><div className="vip-top"><Ticket size={18} /><span>VERY IMPORTANT PERSON</span><Star size={15} /></div><div className="vip-main"><span>THE ONE & ONLY</span><h3>{gift.recipient}</h3><b>HAPPY BIRTHDAY</b></div><div className="vip-bottom"><span>ALL ACCESS · EVERY GOOD THING</span><strong>VIP <i>✳</i></strong></div><div className="vip-hole" /></div>
      <div className="vip-face vip-back"><span>ADMIT ONE</span><h3>To every<br />good thing.</h3><p>This pass grants unlimited access to joy, adventure, fresh starts, good people and the brightest version of the year ahead.</p><b>VALID FOREVER · {gift.age} YEARS OF YOU</b><div className="vip-barcode">▥ ▥▥ ▥ ▥▥▥ ▥ ▥ ▥▥</div></div>
    </motion.div></button><span className="vip-hint">✦ TAP TO FLIP THE PASS ✦</span></section>;
}
