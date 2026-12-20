import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useGift } from '../context/GiftContext';
import { SubPageNav } from '../components/SubPageNav';
import { PhotoWall } from '../components/PhotoWall';
import { Scrapbook } from '../components/Scrapbook';
import { Memories } from '../components/Memories';
import { Footer } from '../components/Footer';

export function AlbumPage() {
  const { gift, ready } = useGift();
  if (!ready) return <div className="loading-screen"><span>✳</span><p>অ্যালবাম খোলা হচ্ছে…</p></div>;
  return <div className={`app-shell theme-${gift.theme}`}><SubPageNav /><main className="subpage-main"><motion.div className="subpage-intro" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}><span className="eyebrow">স্মৃতির অ্যালবাম</span><h1>কিছু ছবি<br /><em>কিছু সাধারণ স্মৃতি।</em></h1><p>পুরোনো ছবি ও জন্মদিনের জন্য সাজানো কয়েকটি নোট।</p></motion.div><PhotoWall /><Scrapbook /><Memories /></main><div className="subpage-return"><Link to="/"><ArrowLeft size={15} /> জন্মদিনের পাতায় ফিরে যাও</Link></div><Footer /></div>;
}
