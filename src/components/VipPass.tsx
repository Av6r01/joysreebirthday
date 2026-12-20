import { useState } from 'react';
import { motion } from 'framer-motion';
import { Ticket, Star } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function VipPass() {
  const { gift } = useGift();
  const [back, setBack] = useState(false);
  return <section className="vip-section section-pad"><div className="vip-heading"><span className="eyebrow">জন্মদিনের বিশেষ পাস</span><h2>আজকের দিনটি<br /><em>আনন্দে কাটুক।</em></h2><p>পাসটি উল্টে দেখো।</p></div><button type="button" className="vip-card-wrap" onClick={() => setBack(value => !value)} aria-label="জন্মদিনের পাস উল্টে দেখো"><motion.div className="vip-card" animate={{ rotateY: back ? 180 : 0 }} transition={{ duration: .65, type: 'spring', stiffness: 90, damping: 14 }}>
      <div className="vip-face vip-front"><div className="vip-top"><Ticket size={18} /><span>জন্মদিনের বিশেষ অতিথি</span><Star size={15} /></div><div className="vip-main"><span>আজকের উদযাপন</span><h3>{gift.recipient}</h3><b>শুভ জন্মদিন</b></div><div className="vip-bottom"><span>নতুন বছর · নতুন সম্ভাবনা</span><strong>বিশেষ পাস <i>✳</i></strong></div><div className="vip-hole" /></div>
      <div className="vip-face vip-back"><span>শুভেচ্ছা</span><h3>সুন্দর প্রতিটি<br />অভিজ্ঞতার জন্য।</h3><p>নতুন অভিজ্ঞতা, আনন্দ, শেখা, ভালো সময় এবং সুন্দর সম্ভাবনায় ভরে উঠুক তোমার নতুন বছর।</p><b>শুভ {gift.age.toLocaleString('bn-BD')}তম জন্মদিন</b><div className="vip-barcode">▥ ▥▥ ▥ ▥▥▥ ▥ ▥ ▥▥</div></div>
    </motion.div></button><span className="vip-hint">✦ পাসটি উল্টে দেখো ✦</span></section>;
}
