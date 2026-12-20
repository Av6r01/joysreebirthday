import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useGift } from '../context/GiftContext';

export function Footer() {
  const { gift } = useGift();
  return <footer className="site-footer"><div className="footer-top"><span>শুভ জন্মদিন · {gift.birthday ? new Date(`${gift.birthday}T00:00:00`).toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }) : 'জন্মদিনের আয়োজন'}</span><Link to="/#top" aria-label="মূল পাতার ওপরে ফিরে যাও"><ArrowUp /></Link></div><h2>{gift.closingTitle}</h2><p>{gift.closingText}</p><strong className="footer-signature">{gift.closingSignature}</strong><span className="footer-bottom">{gift.recipient}-এর জন্য জন্মদিনের শুভেচ্ছা</span><span className="footer-credit">a little gift from Avro Roy</span></footer>;
}
