import { Navigation } from '../components/Navigation';
import { Hero } from '../components/Hero';
import { Story, Reasons } from '../components/Story';
import { Memories } from '../components/Memories';
import { VideoGallery } from '../components/VideoGallery';
import { Timeline } from '../components/Timeline';
import { Letter } from '../components/Letter';
import { Cake } from '../components/Cake';
import { Chat } from '../components/Chat';
import { MusicPlayer } from '../components/MusicPlayer';
import { Footer } from '../components/Footer';
import { CurtainIntro } from '../components/CurtainIntro';
import { PhotoWall } from '../components/PhotoWall';
import { Scrapbook } from '../components/Scrapbook';
import { Magazine } from '../components/Magazine';
import { NicknameGallery } from '../components/NicknameGallery';
import { VipPass } from '../components/VipPass';
import { useGift } from '../context/GiftContext';

export function Experience() {
  const { gift, ready } = useGift();
  if (!ready) return <div className="loading-screen"><span>✳</span><p>Setting up a little celebration…</p></div>;
  return (
    <div className={`app-shell theme-${gift.theme}`}>
      <CurtainIntro />
      <Navigation />
      <main>
        <Hero />
        <Story />
        <Reasons />
        <PhotoWall />
        <Scrapbook />
        <Memories />
        <VideoGallery />
        <Timeline />
        <Magazine />
        <NicknameGallery />
        <Letter />
        <VipPass />
        <Cake />
        <Chat />
      </main>
      <Footer />
      <MusicPlayer />
    </div>
  );
}
