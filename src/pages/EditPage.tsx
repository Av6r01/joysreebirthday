import { useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Download, ImagePlus, Music2, Trash2, Check, WandSparkles, RefreshCw } from 'lucide-react';
import { useGift } from '../context/GiftContext';
import { downloadDeploymentPackage } from '../lib/exportPackage';
import { clearAllMedia } from '../lib/mediaDb';
import type { ThemeId } from '../types';

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return <label className="editor-field"><span className="field-label">{label}</span>{children}{hint && <small>{hint}</small>}</label>;
}

const themeChoices: { id: ThemeId; name: string; note: string }[] = [
  { id: 'rose', name: 'Rose', note: 'warm pink' },
  { id: 'lavender', name: 'Lavender', note: 'soft lilac' },
  { id: 'peach', name: 'Peach', note: 'sunset glow' },
  { id: 'midnight', name: 'Midnight', note: 'deep night' }
];

export function EditPage() {
  const { gift, updateGift, updateReason, updateMemory, addPhotos, removePhoto, setAudio, clearAudio, mediaUrls, ready } = useGift();
  const photoInput = useRef<HTMLInputElement>(null);
  const audioInput = useRef<HTMLInputElement>(null);
  const [exporting, setExporting] = useState(false);
  const [notice, setNotice] = useState('');

  const handlePhotos = async (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files?.length) {
      try {
        const result = await addPhotos(event.target.files);
        const addedText = `${result.added} photo${result.added === 1 ? '' : 's'} added`;
        const skippedText = result.skipped ? `; ${result.skipped} skipped (images only, up to 12 MB each)` : '';
        setNotice(`${addedText}${skippedText}.`);
      } catch {
        setNotice('এই ব্রাউজারে ছবি সংরক্ষণ করা যাচ্ছে না। localhost বা HTTPS-এ চেষ্টা করো।');
      }
      event.target.value = '';
    }
  };

  const handleAudio = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try { await setAudio(file); setNotice('অডিও যুক্ত হয়েছে।'); }
      catch (error) { setNotice(error instanceof Error ? error.message : 'অডিও ফাইল যোগ করা যায়নি।'); }
      event.target.value = '';
    }
  };

  const handleRemovePhoto = async (id: string) => {
    try {
      await removePhoto(id);
      setNotice('ছবিটি অ্যালবাম থেকে সরানো হয়েছে।');
    } catch {
      setNotice('ছবিটি সরানো যায়নি। ব্রাউজারের storage permission পরীক্ষা করো।');
    }
  };

  const handleClearAudio = async () => {
    try {
      await clearAudio();
      setNotice('অডিও সরানো হয়েছে।');
    } catch {
      setNotice('অডিও সরানো যায়নি। আবার চেষ্টা করো।');
    }
  };

  const handleReset = async () => {
    try {
      await clearAllMedia();
    } catch {
      setNotice('Browser media storage পরিষ্কার করা যায়নি। Storage permission পরীক্ষা করো।');
      return;
    }
    try {
      localStorage.removeItem('birthday-surprise-config-v1');
      localStorage.removeItem('birthday-surprise-config-v2');
      localStorage.removeItem('birthday-surprise-config-v3');
    } catch {
      setNotice('Media file মুছে গেছে, তবে local text configuration মুছতে পারিনি। Browser permission পরীক্ষা করো।');
      return;
    }
    window.location.reload();
  };

  const handleExport = async () => {
    setExporting(true); setNotice('ডিপ্লয়মেন্ট ZIP তৈরি হচ্ছে…');
    try { await downloadDeploymentPackage(gift); setNotice('ZIP তৈরি হয়েছে। ZIP-এর DEPLOY-INSTRUCTIONS.txt অনুসরণ করো।'); }
    catch (error) { setNotice(error instanceof Error ? error.message : 'ZIP তৈরি করা যায়নি.'); }
    finally { setExporting(false); }
  };

  if (!ready) return <div className="loading-screen"><span>✳</span><p>Opening your studio…</p></div>;

  return (
    <div className="editor-shell">
      <header className="editor-topbar"><Link to="/" className="editor-brand"><span>✳</span> জন্মদিনের স্টুডিও</Link><div className="editor-top-actions"><span className="save-status"><Check size={14} /> এই ব্রাউজারে স্বয়ংক্রিয়ভাবে সংরক্ষিত হচ্ছে</span><Link to="/" className="preview-link">ওয়েবসাইট দেখো <ArrowUpRight size={15} /></Link></div></header>
      <div className="editor-layout">
        <aside className="editor-sidebar"><span className="eyebrow">তোমার সম্পাদনার জায়গা</span><h1>নিজের মতো করে<br /><em>সাজিয়ে নাও।</em></h1><p>এখানে লেখাগুলো ও ছবি সম্পাদনা করা যায়। পরিবর্তনগুলো preview-তে দেখা যাবে।</p><div className="editor-nav"><a href="#basics">01 <span>প্রাথমিক তথ্য</span></a><a href="#look">02 <span>ডিজাইন</span></a><a href="#photos">03 <span>ছবির অ্যালবাম</span></a><a href="#story-copy">04 <span>লেখাগুলো</span></a><a href="#sound">05 <span>অডিও</span></a></div><Link to="/" className="back-home"><ArrowLeft size={15} /> মূল পাতায় ফিরে যাও</Link><div className="sidebar-note">জন্মদিনের আয়োজন<br /><b>নিজের মতো সাজাও।</b><span>✳</span></div></aside>
        <main className="editor-main">
          <div className="editor-heading"><div><span className="eyebrow">জন্মদিনের ওয়েবসাইট / সম্পাদনা</span><h2>জন্মদিনের আয়োজন সাজাও</h2><p>নাম, ছবি ও লেখাগুলো ঠিক করে নাও।</p></div><div className="editor-counter"><b>{gift.photos.length.toString().padStart(2, '0')}</b><span>ছবি<br />যুক্ত</span></div></div>

          <section className="editor-card" id="basics"><div className="editor-card-heading"><span>01</span><div><h3>প্রাথমিক তথ্য</h3><p>কার জন্মদিন?</p></div></div><div className="editor-fields two-col">
            <Field label="Recipient name"><input value={gift.recipient} onChange={e => updateGift({ recipient: e.target.value })} placeholder="e.g. Alex" maxLength={45} /></Field>
            <Field label="Age to reveal" hint="এই আয়োজনের জন্য বয়স ১৭ বছর নির্ধারিত।"><input type="number" min="17" max="17" value={17} readOnly /></Field>
            <Field label="Birthday date" hint="Used for your personal configuration and countdown ideas."><input type="date" value={gift.birthday} onChange={e => updateGift({ birthday: e.target.value })} /></Field>
            <Field label="Small eyebrow line"><input value={gift.eyebrow} onChange={e => updateGift({ eyebrow: e.target.value })} maxLength={70} /></Field>
          </div><div className="editor-fields"><Field label="Main birthday headline"><input value={gift.headline} onChange={e => updateGift({ headline: e.target.value })} maxLength={38} /></Field><Field label="Short subtitle"><textarea rows={2} value={gift.subtitle} onChange={e => updateGift({ subtitle: e.target.value })} maxLength={160} /></Field></div></section>

          <section className="editor-card" id="look"><div className="editor-card-heading"><span>02</span><div><h3>ডিজাইন</h3><p>পাতার রঙের থিম বেছে নাও।</p></div></div><div className="theme-picker">{themeChoices.map(theme => <button type="button" key={theme.id} className={`theme-choice swatch-${theme.id} ${gift.theme === theme.id ? 'selected' : ''}`} onClick={() => updateGift({ theme: theme.id })}><span className="theme-dot" /><b>{theme.name}</b><small>{theme.note}</small>{gift.theme === theme.id && <Check size={15} />}</button>)}</div></section>

          <section className="editor-card" id="photos"><div className="editor-card-heading"><span>03</span><div><h3>ছবির অ্যালবাম</h3><p>নিজের ছবি যোগ করো। JPG, PNG, WEBP; প্রতিটি সর্বোচ্চ ১২ MB।</p></div></div><input ref={photoInput} type="file" accept="image/*" multiple hidden onChange={handlePhotos} /><button type="button" className="upload-zone" onClick={() => photoInput.current?.click()}><ImagePlus size={25} /><b>ছবি যোগ করো</b><span>ডিভাইস থেকে এক বা একাধিক ছবি বেছে নাও</span><small>ডিপ্লয়মেন্ট ZIP export না করা পর্যন্ত ফাইলগুলো এই ব্রাউজারে থাকবে।</small></button>
            {gift.photos.length > 0 && <div className="editor-photo-grid">{gift.photos.map(photo => { const src = photo.src || mediaUrls[photo.id]; return <div className="editor-photo" key={photo.id}>{src && <img src={src} alt={photo.alt} />}<input aria-label="Photo caption" value={photo.caption} onChange={e => updateGift({ photos: gift.photos.map(item => item.id === photo.id ? { ...item, caption: e.target.value } : item) })} /><button type="button" onClick={() => void handleRemovePhoto(photo.id)} aria-label="Remove photo"><Trash2 size={15} /></button></div>; })}</div>}
          </section>

          <section className="editor-card" id="story-copy"><div className="editor-card-heading"><span>04</span><div><h3>লেখাগুলো</h3><p>The personal details make this feel real.</p></div></div><div className="editor-fields"><Field label="শুরুর ছোট্ট বার্তা"><textarea rows={3} value={gift.openingNote} onChange={e => updateGift({ openingNote: e.target.value })} maxLength={500} /></Field><Field label="জন্মদিনের প্রথম শুভেচ্ছা"><textarea rows={8} value={gift.intro} onChange={e => updateGift({ intro: e.target.value })} maxLength={2400} /></Field><Field label="পুরোনো ছবির অংশের শিরোনাম"><input value={gift.memoryIntroTitle} onChange={e => updateGift({ memoryIntroTitle: e.target.value })} maxLength={90} /></Field><Field label="পুরোনো ছবির নিরপেক্ষ ভূমিকা"><textarea rows={4} value={gift.memoryIntro} onChange={e => updateGift({ memoryIntro: e.target.value })} maxLength={900} /></Field><Field label="চিঠির শিরোনাম"><input value={gift.letterTitle} onChange={e => updateGift({ letterTitle: e.target.value })} maxLength={65} /></Field><Field label="চিঠির লেখা"><textarea rows={6} value={gift.letter} onChange={e => updateGift({ letter: e.target.value })} maxLength={1600} /></Field></div><div className="editor-subheading"><h4>ছয়টি ছোট্ট নোট / Six little notes</h4><span>বাংলা, English ও Banglish একসঙ্গে সাজানো</span></div><div className="editor-memory-list">{gift.notes.map((note, index) => <div className="editor-memory" key={index}><Field label={`নোট ${index + 1} · শিরোনাম / Title`}><input value={note.title} onChange={e => updateGift({ notes: gift.notes.map((item, i) => i === index ? { ...item, title: e.target.value } : item) })} maxLength={90} /></Field><Field label="বাংলা লেখা / Bangla copy"><textarea rows={4} value={note.text} onChange={e => updateGift({ notes: gift.notes.map((item, i) => i === index ? { ...item, text: e.target.value } : item) })} maxLength={900} /></Field><Field label="English line"><input value={note.english ?? ''} onChange={e => updateGift({ notes: gift.notes.map((item, i) => i === index ? { ...item, english: e.target.value } : item) })} maxLength={140} placeholder="A little reminder for a beautiful year." /></Field><Field label="Banglish line / Roman Bangla"><input value={note.banglish ?? ''} onChange={e => updateGift({ notes: gift.notes.map((item, i) => i === index ? { ...item, banglish: e.target.value } : item) })} maxLength={180} placeholder="Nijer moto kore egiye jao." /></Field></div>)}</div><div className="editor-subheading"><h4>পাঁচটি ইতিবাচক দিক</h4><span>পাতায় ছোট কার্ড হিসেবে দেখানো হবে</span></div><div className="editor-fields">{gift.reasons.map((reason, index) => <Field key={index} label={`দিক ০${index + 1}`}><input value={reason} onChange={e => updateReason(index, e.target.value)} maxLength={130} /></Field>)}</div>
            <div className="editor-subheading"><h4>আটটি ছোট কার্ড</h4><span>আটটি ছোট শুভেচ্ছা কার্ড</span></div><div className="editor-fields two-col">{gift.nicknames.map((nickname, index) => <Field key={index} label={`কার্ড ${index + 1}`}><input value={nickname} onChange={e => updateGift({ nicknames: gift.nicknames.map((item, i) => i === index ? e.target.value : item) })} maxLength={35} /></Field>)}</div>
            <div className="editor-subheading"><h4>তিনটি সময়ের অধ্যায়</h4><span>টাইমলাইনে তিনটি অধ্যায়</span></div><div className="editor-memory-list">{gift.memories.map((memory, index) => <div className="editor-memory" key={index}><Field label={`অধ্যায় ${index + 1} · ছোট শিরোনাম`}><input value={memory.year} onChange={e => updateMemory(index, { year: e.target.value })} maxLength={30} /></Field><Field label="শিরোনাম"><input value={memory.title} onChange={e => updateMemory(index, { title: e.target.value })} maxLength={65} /></Field><Field label="বর্ণনা"><textarea rows={2} value={memory.text} onChange={e => updateMemory(index, { text: e.target.value })} maxLength={170} /></Field></div>)}</div>
            <div className="editor-subheading"><h4>চারটি ছোট বার্তা</h4><span>প্রতি বার্তায় একটি লেখা</span></div><div className="editor-fields">{gift.chatMessages.map((message, index) => <Field key={index} label={`বার্তা ${index + 1}`}><textarea rows={2} value={message} onChange={e => updateGift({ chatMessages: gift.chatMessages.map((item, i) => i === index ? e.target.value : item) })} maxLength={180} /></Field>)}</div>
            <div className="editor-subheading"><h4>শেষের শুভেচ্ছা</h4><span>সাইটের শেষ অংশে দেখানো হবে</span></div><div className="editor-fields"><Field label="শেষের শিরোনাম"><input value={gift.closingTitle} onChange={e => updateGift({ closingTitle: e.target.value })} maxLength={90} /></Field><Field label="শেষের বার্তা"><textarea rows={4} value={gift.closingText} onChange={e => updateGift({ closingText: e.target.value })} maxLength={900} /></Field><Field label="স্বাক্ষর"><input value={gift.closingSignature} onChange={e => updateGift({ closingSignature: e.target.value })} maxLength={90} /></Field></div>
            
          </section>

          <section className="editor-card" id="sound"><div className="editor-card-heading"><span>05</span><div><h3>গান ও অডিও</h3><p>YouTube link অথবা নিজের audio file ব্যবহার করা যাবে। দর্শক play চাপলেই গান শুরু হবে।</p></div></div><Field label="YouTube music link" hint="YouTube video, youtu.be বা YouTube Music link পেস্ট করো। Local audio upload থাকলে সেটিই আগে বাজবে।"><input type="url" value={gift.youtubeUrl ?? ''} onChange={e => updateGift({ youtubeUrl: e.target.value })} placeholder="https://youtu.be/xxxxxxxxxxx" maxLength={300} /></Field><input ref={audioInput} type="file" accept="audio/*" hidden onChange={handleAudio} /><div className="audio-upload"><div className="audio-icon"><Music2 /></div><div><b>{gift.audioId || gift.audioSrc ? gift.musicTitle : 'YouTube soundtrack প্রস্তুত'}</b><span>{gift.audioId || gift.audioSrc ? 'Uploaded audio যুক্ত আছে।' : gift.youtubeUrl ? 'YouTube link যুক্ত আছে।' : 'YouTube link বা audio file যোগ করো।'}</span></div><button type="button" onClick={() => audioInput.current?.click()}>{gift.audioId || gift.audioSrc ? 'অডিও বদলাও' : 'Audio upload'}</button>{(gift.audioId || gift.audioSrc) && <button type="button" className="icon-button" onClick={() => void handleClearAudio()} aria-label="Remove audio"><Trash2 size={16} /></button>}</div><Field label="গানের শিরোনাম"><input value={gift.musicTitle} onChange={e => updateGift({ musicTitle: e.target.value })} maxLength={65} /></Field><Field label="শিল্পী / সংক্ষিপ্ত লেখা"><input value={gift.musicArtist} onChange={e => updateGift({ musicArtist: e.target.value })} maxLength={65} /></Field></section>

          <section className="export-card"><div className="export-icon"><WandSparkles /></div><div className="export-copy"><span className="eyebrow">প্রকাশের জন্য প্রস্তুত?</span><h3>তোমার জন্মদিনের ওয়েবসাইট export করো।</h3><p>কনফিগারেশন, ছবি, ভিডিও, poster ও অডিওসহ একটি ZIP তৈরি হবে। সেটি project-এর public folder-এ কপি করে deploy করো।</p></div><button type="button" className="export-button" onClick={() => void handleExport()} disabled={exporting}><Download size={17} /> {exporting ? 'তৈরি হচ্ছে…' : 'ডিপ্লয়মেন্ট ZIP তৈরি করো'}</button></section>
          {notice && <div className="editor-notice"><Check size={15} />{notice}<button type="button" onClick={() => setNotice('')} aria-label="Dismiss notice">×</button></div>}
          <div className="editor-bottom"><Link to="/" className="back-home"><ArrowLeft size={15} /> পরিবর্তনগুলো preview করো</Link><button type="button" className="quiet-reset" onClick={() => void handleReset()}><RefreshCw size={13} /> স্থানীয় পরিবর্তন মুছে ফেলো</button></div>
        </main>
      </div>
    </div>
  );
}
