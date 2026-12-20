import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useGift } from '../context/GiftContext';
import { SubPageNav } from '../components/SubPageNav';
import { Letter } from '../components/Letter';
import { VipPass } from '../components/VipPass';
import { Chat } from '../components/Chat';
import { Cake } from '../components/Cake';
import { Footer } from '../components/Footer';

export function LetterPage() {
  const { gift, ready } = useGift();
  if (!ready) return <div className="loading-screen"><span>✳</span><p>চিঠি খোলা হচ্ছে…</p></div>;
  return <div className={`app-shell theme-${gift.theme}`}><SubPageNav /><main className="subpage-main"><motion.div className="subpage-intro" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}><span className="eyebrow">জন্মদিনের চিঠি</span><h1>জন্মদিনের শুভেচ্ছা<br /><em>ও কয়েকটি কথা।</em></h1><p>জন্মদিনের জন্য লেখা কয়েকটি কথা।</p></motion.div><Letter /><VipPass /><Chat /><Cake /></main><div className="subpage-return"><Link to="/"><ArrowLeft size={15} /> জন্মদিনের পাতায় ফিরে যাও</Link></div><Footer /></div>;
}
