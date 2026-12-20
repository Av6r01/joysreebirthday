import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Mic, MicOff } from 'lucide-react';
import { SectionTitle } from './SectionTitle';
import { useGift } from '../context/GiftContext';

type MicStatus = 'idle' | 'listening' | 'unavailable' | 'error';

export function Cake() {
  const { gift } = useGift();
  const [blown, setBlown] = useState(false);
  const [micStatus, setMicStatus] = useState<MicStatus>('idle');
  const [micStarting, setMicStarting] = useState(false);
  const [micMessage, setMicMessage] = useState('');
  const streamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const frameRef = useRef<number | null>(null);

  const stopMicrophone = async () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;
    const context = audioContextRef.current;
    audioContextRef.current = null;
    if (context && context.state !== 'closed') await context.close().catch(() => undefined);
    setMicStatus('idle');
  };

  const celebrateWish = () => {
    void stopMicrophone();
    setBlown(true);
    confetti({ particleCount: 120, spread: 95, origin: { y: 0.66 }, scalar: 0.85, disableForReducedMotion: true });
  };

  const startMicrophone = async () => {
    if (micStarting) return;
    if (micStatus === 'listening') { await stopMicrophone(); setMicMessage('মাইক্রোফোন শোনা বন্ধ করা হয়েছে।'); return; }
    const AudioContextConstructor = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia || !AudioContextConstructor) {
      setMicStatus('unavailable');
      setMicMessage('মাইক্রোফোন ব্যবহারের জন্য HTTPS বা localhost এবং সমর্থিত ব্রাউজার প্রয়োজন। নিচের বোতাম দিয়ে মোমবাতি নেভাতে পারো।');
      return;
    }
    setMicStarting(true);
    setMicMessage('মাইক্রোফোনের অনুমতি নেওয়া হচ্ছে…');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } });
      streamRef.current = stream;
      const context = new AudioContextConstructor();
      audioContextRef.current = context;
      await context.resume();
      const analyser = context.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.25;
      context.createMediaStreamSource(stream).connect(analyser);
      const samples = new Uint8Array(analyser.fftSize);
      let loudFrames = 0;
      setMicStatus('listening');
      setMicMessage('শুনছি। মাইক্রোফোনের দিকে আস্তে ফুঁ দাও।');
      const detect = () => {
        analyser.getByteTimeDomainData(samples);
        let sum = 0;
        for (const sample of samples) {
          const centered = (sample - 128) / 128;
          sum += centered * centered;
        }
        const rms = Math.sqrt(sum / samples.length);
        loudFrames = rms > 0.13 ? loudFrames + 1 : Math.max(0, loudFrames - 2);
        if (loudFrames >= 10) {
          setMicMessage('ইচ্ছে পূরণের নতুন বছর হোক।');
          celebrateWish();
          return;
        }
        frameRef.current = requestAnimationFrame(detect);
      };
      frameRef.current = requestAnimationFrame(detect);
    } catch (error) {
      await stopMicrophone();
      setMicStatus('error');
      setMicMessage(error instanceof Error && error.name === 'NotAllowedError' ? 'মাইক্রোফোন ব্যবহারের অনুমতি পাওয়া যায়নি। চাইলে বোতাম দিয়ে মোমবাতি নেভাতে পারো।' : 'মাইক্রোফোন ব্যবহার করা যাচ্ছে না। নিচের বোতামটি ব্যবহার করো।');
    } finally {
      setMicStarting(false);
    }
  };

  useEffect(() => () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    streamRef.current?.getTracks().forEach(track => track.stop());
    void audioContextRef.current?.close().catch(() => undefined);
  }, []);

  const resetWish = () => { setBlown(false); setMicMessage(''); };

  return (
    <section className="cake-section section-pad" id="wish">
      <SectionTitle kicker="একটি ইচ্ছে করো" title="জন্মদিনের কেক" description="চোখ বন্ধ করো, একটি ইচ্ছে করো, তারপর মোমবাতিগুলো নিভিয়ে দাও।" />
      <div className="cake-stage">
        <div className="cake-sparkles" aria-hidden="true">✦　·　✧　·　✳</div>
        <div className="cake-art">
          <div className="cake-candles">{Array.from({ length: Math.min(Math.max(gift.age % 8 || 5, 3), 7) }).map((_, i) => <span className="candle" key={i}><i className={blown ? 'flame is-out' : 'flame'} /></span>)}</div>
          <div className="cake-top"><span>✦</span><span>✧</span><span>✦</span></div><div className="cake-layer layer-one" /><div className="cake-layer layer-two" /><div className="cake-plate" />
        </div>
        <motion.p className="wish-note" key={blown ? 'after' : 'before'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{blown ? 'তোমার নতুন বছর আনন্দে ভরে উঠুক।' : 'চোখ বন্ধ করে একটি সুন্দর ইচ্ছে করো।'}</motion.p>
        {blown ? <button type="button" className="primary-button wish-button" onClick={resetWish}>আবার একটি ইচ্ছে করো <span>✧</span></button> : <>
          <button type="button" className="primary-button wish-button" onClick={celebrateWish}>মোমবাতি নিভিয়ে দাও <span>✧</span></button>
          <button type="button" className="mic-wish-button" onClick={() => void startMicrophone()} disabled={micStarting}>{micStarting ? <Mic size={15} /> : micStatus === 'listening' ? <MicOff size={15} /> : <Mic size={15} />}{micStarting ? 'অনুমতি নেওয়া হচ্ছে…' : micStatus === 'listening' ? 'মাইক্রোফোন বন্ধ করো' : 'মাইক্রোফোনে ফুঁ দাও'}</button>
        </>}
        {micMessage && <p className={`mic-message ${micStatus === 'error' || micStatus === 'unavailable' ? 'is-warning' : ''}`}>{micMessage}</p>}
      </div>
    </section>
  );
}
