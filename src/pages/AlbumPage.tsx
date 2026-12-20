import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useGift } from '../context/GiftContext';
import { SubPageNav } from '../components/SubPageNav';
import { PhotoWall } from '../components/PhotoWall';
import { Scrapbook } from '../components/Scrapbook';
import { Memories } from '../components/Memories';
import { Footer } from '../components/Footer';

export function AlbumPage() {
  const { gift, ready } = useGift();
  if (!ready) return <div className="loading-screen"><span>✳</span><p>Opening the album…</p></div>;
  return <div className={`app-shell theme-${gift.theme}`}><SubPageNav /><main className="subpage-main"><div className="subpage-intro"><span className="eyebrow">THE MEMORY ROOM</span><h1>A collection of<br /><em>little forever things.</em></h1><p>Photographs, notes and moments worth holding on to.</p></div><PhotoWall /><Scrapbook /><Memories /></main><div className="subpage-return"><Link to="/"><ArrowLeft size={15} /> Return to the birthday page</Link></div><Footer /></div>;
}
