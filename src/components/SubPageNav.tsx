import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function SubPageNav() {
  const { gift } = useGift();
  return <header className="subpage-nav"><Link to="/" className="subpage-brand"><span>✳</span>{gift.recipient} - জন্মদিনের আয়োজন</Link><nav className="subpage-links" aria-label="অ্যালবাম ও চিঠির পৃষ্ঠা"><Link to="/album">অ্যালবাম</Link><Link to="/letter">চিঠি</Link></nav><Link to="/" className="subpage-back"><ArrowLeft size={14} /> জন্মদিনের পাতায় ফিরে যাও</Link><span className="subpage-mark"><Sparkles size={14} /> ছোট্ট ডিজিটাল অ্যালবাম</span></header>;
}
