import { Link } from 'react-router-dom';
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
  if (!ready) return <div className="loading-screen"><span>✳</span><p>Unfolding a little note…</p></div>;
  return <div className={`app-shell theme-${gift.theme}`}><SubPageNav /><main className="subpage-main"><div className="subpage-intro"><span className="eyebrow">A PRIVATE LITTLE CORNER</span><h1>Words, wishes<br /><em>and good things.</em></h1><p>A few things we wanted to say today.</p></div><Letter /><VipPass /><Chat /><Cake /></main><div className="subpage-return"><Link to="/"><ArrowLeft size={15} /> Return to the birthday page</Link></div><Footer /></div>;
}
