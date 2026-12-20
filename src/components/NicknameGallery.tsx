import { motion } from 'framer-motion';
import type { CSSProperties } from 'react';
import { useGift } from '../context/GiftContext';

export function NicknameGallery() {
  const { gift } = useGift();
  const tones = ['#d39d91', '#bca9ca', '#d6b98c', '#9eb6b1', '#d5a6b4', '#b6a8a2', '#c6b179', '#a9a9c6'];
  return <section className="nickname-section section-pad" id="nicknames"><div className="nickname-heading"><span className="eyebrow">EIGHT LITTLE CARDS</span><h2>ছোট ছোট কথা,<br /><em>নতুন দিনের জন্য।</em></h2><p>Chhoto chhoto wishes, just to make the day feel special.</p></div><div className="nickname-scene">{gift.nicknames.slice(0, 10).map((name, index) => <motion.div key={`${name}-${index}`} className="nickname-card" style={{ '--card-tone': tones[index % tones.length], '--card-order': index } as unknown as CSSProperties} initial={{ opacity: 0, y: 35, rotateX: 22 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ delay: index * .07, duration: .65 }} whileHover={{ y: -13, rotateZ: index % 2 ? 3 : -3, scale: 1.06 }}><span>✳</span><b>{name}</b><small>With love</small></motion.div>)}</div></section>;
}
