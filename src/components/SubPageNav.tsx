import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function SubPageNav() {
  const { gift } = useGift();
  return <header className="subpage-nav"><Link to="/" className="subpage-brand"><span>✳</span>{gift.recipient} · Birthday Studio</Link><nav className="subpage-links" aria-label="Album and letter pages"><Link to="/album">Album</Link><Link to="/letter">Letter</Link></nav><Link to="/" className="subpage-back"><ArrowLeft size={14} /> Back to Home</Link><span className="subpage-mark"><Sparkles size={14} /> A little digital keepsake</span></header>;
}
