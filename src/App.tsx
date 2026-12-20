import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { GiftProvider } from './context/GiftContext';
import { Experience } from './pages/Experience';
import { EditPage } from './pages/EditPage';
import { AlbumPage } from './pages/AlbumPage';
import { LetterPage } from './pages/LetterPage';
import './styles.css';

function RoutedApp() {
  return <MotionConfig reducedMotion="user"><GiftProvider><Routes>{import.meta.env.DEV ? <Route path="/edit" element={<EditPage />} /> : null}<Route path="/album" element={<AlbumPage />} /><Route path="/letter" element={<LetterPage />} /><Route path="*" element={<Experience />} /></Routes></GiftProvider></MotionConfig>;
}

export default function App() {
  return <BrowserRouter><RoutedApp /></BrowserRouter>;
}
