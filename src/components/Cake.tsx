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
    setBlown(true);
    confetti({ particleCount: 120, spread: 95, origin: { y: 0.66 }, scalar: 0.85 });
  };

  const startMicrophone = async () => {
    if (micStatus === 'listening') { await stopMicrophone(); setMicMessage('Microphone listening stopped.'); return; }
    if (!navigator.mediaDevices?.getUserMedia || !('AudioContext' in window)) {
      setMicStatus('unavailable');
      setMicMessage('Microphone blow detection is not available in this browser. Use the button below instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } });
      streamRef.current = stream;
      const context = new AudioContext();
      audioContextRef.current = context;
      await context.resume();
      const analyser = context.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.25;
      context.createMediaStreamSource(stream).connect(analyser);
      const samples = new Uint8Array(analyser.fftSize);
      let loudFrames = 0;
      setMicStatus('listening');
      setMicMessage('Listening. Blow gently toward your microphone.');
      const detect = () => {
        analyser.getByteTimeDomainData(samples);
        let sum = 0;
        for (const sample of samples) {
          const centered = (sample - 128) / 128;
          sum += centered * centered;
        }
        const rms = Math.sqrt(sum / samples.length);
        loudFrames = rms > 0.19 ? loudFrames + 1 : Math.max(0, loudFrames - 2);
        if (loudFrames >= 15) {
          void stopMicrophone();
          setMicMessage('Wish sent. Make this year yours.');
          celebrateWish();
          return;
        }
        frameRef.current = requestAnimationFrame(detect);
      };
      frameRef.current = requestAnimationFrame(detect);
    } catch (error) {
      await stopMicrophone();
      setMicStatus('error');
      setMicMessage(error instanceof Error && error.name === 'NotAllowedError' ? 'Microphone permission was denied. You can still blow out the candles with the button.' : 'Could not access the microphone. Use the button instead.');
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
      <SectionTitle kicker="MAKE A WISH" title="One more thing before the party" description="Close your eyes, make a wish, and blow out the candles." />
      <div className="cake-stage">
        <div className="cake-sparkles" aria-hidden="true">✦　·　✧　·　✳</div>
        <div className="cake-art">
          <div className="cake-candles">{Array.from({ length: Math.min(Math.max(gift.age % 8 || 5, 3), 7) }).map((_, i) => <span className="candle" key={i}><i className={blown ? 'flame is-out' : 'flame'} /></span>)}</div>
          <div className="cake-top"><span>♡</span><span>♡</span><span>♡</span></div><div className="cake-layer layer-one" /><div className="cake-layer layer-two" /><div className="cake-plate" />
        </div>
        <motion.p className="wish-note" key={blown ? 'after' : 'before'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{blown ? 'May every good thing find its way to you. ♡' : 'Your wish is between you and the universe.'}</motion.p>
        {blown ? <button className="primary-button wish-button" onClick={resetWish}>Make another wish <span>✧</span></button> : <>
          <button className="primary-button wish-button" onClick={celebrateWish}>Blow out the candles <span>✧</span></button>
          <button className="mic-wish-button" onClick={() => void startMicrophone()}>{micStatus === 'listening' ? <MicOff size={15} /> : <Mic size={15} />}{micStatus === 'listening' ? 'Stop microphone' : 'Blow using your microphone'}</button>
        </>}
        {micMessage && <p className={`mic-message ${micStatus === 'error' || micStatus === 'unavailable' ? 'is-warning' : ''}`}>{micMessage}</p>}
      </div>
    </section>
  );
}
