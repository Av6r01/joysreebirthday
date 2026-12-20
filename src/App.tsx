import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { GiftProvider } from './context/GiftContext';
import { Experience } from './pages/Experience';
import { AlbumPage } from './pages/AlbumPage';
import { LetterPage } from './pages/LetterPage';
import './styles.css';

const EditPage = lazy(() => import('./pages/EditPage').then(module => ({ default: module.EditPage })));

function RouteScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function RoutedApp() {
  return <MotionConfig reducedMotion="user"><GiftProvider><RouteScrollManager /><Routes>
    {import.meta.env.DEV && <Route path="/edit" element={<Suspense fallback={<div className="loading-screen">এডিটর খুলছে…</div>}><EditPage /></Suspense>} />}
    <Route path="/album" element={<AlbumPage />} />
    <Route path="/letter" element={<LetterPage />} />
    <Route path="*" element={<Experience />} />
  </Routes></GiftProvider></MotionConfig>;
}

export default function App() {
  return <BrowserRouter><RoutedApp /></BrowserRouter>;
}
