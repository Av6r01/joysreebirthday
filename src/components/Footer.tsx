import { ArrowUp, Heart } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function Footer() {
  const { gift } = useGift();
  return <footer className="site-footer"><div className="footer-top"><span>ONE DAY. A MILLION LITTLE REASONS.</span><a href="#top" aria-label="Back to top"><ArrowUp /></a></div><h2>Keep being <em>you.</em></h2><p>Made with <Heart size={13} fill="currentColor" /> for {gift.recipient}.</p><span className="footer-bottom">A LITTLE DIGITAL KEEPSAKE · {new Date().getFullYear()}</span></footer>;
}
