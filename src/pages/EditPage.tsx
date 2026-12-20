import { useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Download, ImagePlus, Music2, Trash2, Check, WandSparkles, RefreshCw } from 'lucide-react';
import { useGift } from '../context/GiftContext';
import { downloadDeploymentPackage } from '../lib/exportPackage';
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
        setNotice('Photo storage is unavailable in this browser. Try a current browser on localhost or HTTPS.');
      }
      event.target.value = '';
    }
  };

  const handleAudio = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try { await setAudio(file); setNotice('Your birthday soundtrack is ready.'); }
      catch (error) { setNotice(error instanceof Error ? error.message : 'Could not add this audio file.'); }
      event.target.value = '';
    }
  };

  const handleExport = async () => {
    setExporting(true); setNotice('Preparing your deployment package…');
    try { await downloadDeploymentPackage(gift); setNotice('Package downloaded. Follow DEPLOY-INSTRUCTIONS.txt inside the ZIP.'); }
    catch (error) { setNotice(error instanceof Error ? error.message : 'Export failed.'); }
    finally { setExporting(false); }
  };

  if (!ready) return <div className="loading-screen"><span>✳</span><p>Opening your studio…</p></div>;

  return (
    <div className="editor-shell">
      <header className="editor-topbar"><Link to="/" className="editor-brand"><span>✳</span> Birthday Studio</Link><div className="editor-top-actions"><span className="save-status"><Check size={14} /> Auto-saved in this browser</span><Link to="/" className="preview-link">Preview website <ArrowUpRight size={15} /></Link></div></header>
      <div className="editor-layout">
        <aside className="editor-sidebar"><span className="eyebrow">YOUR CREATIVE SPACE</span><h1>Make it<br /><em>personal.</em></h1><p>Every detail is editable. Changes appear in the preview as you type.</p><div className="editor-nav"><a href="#basics">01 <span>The basics</span></a><a href="#look">02 <span>Look & feel</span></a><a href="#photos">03 <span>Photo gallery</span></a><a href="#story-copy">04 <span>Your words</span></a><a href="#sound">05 <span>Soundtrack</span></a></div><Link to="/" className="back-home"><ArrowLeft size={15} /> Back to the experience</Link><div className="sidebar-note">A GOOD GIFT IS<br /><b>ALWAYS PERSONAL.</b><span>✳</span></div></aside>
        <main className="editor-main">
          <div className="editor-heading"><div><span className="eyebrow">BIRTHDAY EXPERIENCE / CUSTOMIZER</span><h2>Build the celebration</h2><p>Start with the person. Add the moments. Make it yours.</p></div><div className="editor-counter"><b>{gift.photos.length.toString().padStart(2, '0')}</b><span>PHOTOS<br />ADDED</span></div></div>

          <section className="editor-card" id="basics"><div className="editor-card-heading"><span>01</span><div><h3>The basics</h3><p>Who are we celebrating?</p></div></div><div className="editor-fields two-col">
            <Field label="Recipient name"><input value={gift.recipient} onChange={e => updateGift({ recipient: e.target.value })} placeholder="e.g. Alex" maxLength={45} /></Field>
            <Field label="Age to reveal"><input type="number" min="1" max="120" value={gift.age} onChange={e => updateGift({ age: Math.min(120, Math.max(1, Number(e.target.value) || 1)) })} /></Field>
            <Field label="Birthday date" hint="Used for your personal configuration and countdown ideas."><input type="date" value={gift.birthday} onChange={e => updateGift({ birthday: e.target.value })} /></Field>
            <Field label="Small eyebrow line"><input value={gift.eyebrow} onChange={e => updateGift({ eyebrow: e.target.value })} maxLength={70} /></Field>
          </div><div className="editor-fields"><Field label="Main birthday headline"><input value={gift.headline} onChange={e => updateGift({ headline: e.target.value })} maxLength={38} /></Field><Field label="Short subtitle"><textarea rows={2} value={gift.subtitle} onChange={e => updateGift({ subtitle: e.target.value })} maxLength={160} /></Field></div></section>

          <section className="editor-card" id="look"><div className="editor-card-heading"><span>02</span><div><h3>Look & feel</h3><p>Choose the atmosphere of the page.</p></div></div><div className="theme-picker">{themeChoices.map(theme => <button key={theme.id} className={`theme-choice swatch-${theme.id} ${gift.theme === theme.id ? 'selected' : ''}`} onClick={() => updateGift({ theme: theme.id })}><span className="theme-dot" /><b>{theme.name}</b><small>{theme.note}</small>{gift.theme === theme.id && <Check size={15} />}</button>)}</div></section>

          <section className="editor-card" id="photos"><div className="editor-card-heading"><span>03</span><div><h3>The photo gallery</h3><p>Use real moments. JPG, PNG, WEBP. Up to 12 MB each.</p></div></div><input ref={photoInput} type="file" accept="image/*" multiple hidden onChange={handlePhotos} /><button className="upload-zone" onClick={() => photoInput.current?.click()}><ImagePlus size={25} /><b>Add your photos</b><span>Choose one or more images from your device</span><small>Files stay in this browser until you export the deployment package.</small></button>
            {gift.photos.length > 0 && <div className="editor-photo-grid">{gift.photos.map(photo => { const src = photo.src || mediaUrls[photo.id]; return <div className="editor-photo" key={photo.id}>{src && <img src={src} alt={photo.alt} />}<input aria-label="Photo caption" value={photo.caption} onChange={e => updateGift({ photos: gift.photos.map(item => item.id === photo.id ? { ...item, caption: e.target.value } : item) })} /><button onClick={() => void removePhoto(photo.id)} aria-label="Remove photo"><Trash2 size={15} /></button></div>; })}</div>}
          </section>

          <section className="editor-card" id="story-copy"><div className="editor-card-heading"><span>04</span><div><h3>Your words</h3><p>The personal details make this feel real.</p></div></div><div className="editor-fields"><Field label="Intro / opening note"><textarea rows={3} value={gift.intro} onChange={e => updateGift({ intro: e.target.value })} maxLength={380} /></Field><Field label="Letter title"><input value={gift.letterTitle} onChange={e => updateGift({ letterTitle: e.target.value })} maxLength={65} /></Field><Field label="Your letter"><textarea rows={6} value={gift.letter} onChange={e => updateGift({ letter: e.target.value })} maxLength={1600} /></Field></div><div className="editor-subheading"><h4>Five little reasons</h4><span>Displayed as small cards on the page</span></div><div className="editor-fields">{gift.reasons.map((reason, index) => <Field key={index} label={`Reason 0${index + 1}`}><input value={reason} onChange={e => updateReason(index, e.target.value)} maxLength={130} /></Field>)}</div>
            <div className="editor-subheading"><h4>Nickname cards</h4><span>Short names shown in the starry gallery</span></div><div className="editor-fields two-col">{gift.nicknames.map((nickname, index) => <Field key={index} label={`Nickname ${index + 1}`}><input value={nickname} onChange={e => updateGift({ nicknames: gift.nicknames.map((item, i) => i === index ? e.target.value : item) })} maxLength={35} /></Field>)}</div>
            <div className="editor-subheading"><h4>Story chapters</h4><span>Three moments in the timeline</span></div><div className="editor-memory-list">{gift.memories.map((memory, index) => <div className="editor-memory" key={index}><Field label={`Chapter ${index + 1} · small label`}><input value={memory.year} onChange={e => updateMemory(index, { year: e.target.value })} maxLength={30} /></Field><Field label="Title"><input value={memory.title} onChange={e => updateMemory(index, { title: e.target.value })} maxLength={65} /></Field><Field label="Description"><textarea rows={2} value={memory.text} onChange={e => updateMemory(index, { text: e.target.value })} maxLength={170} /></Field></div>)}</div>
            <div className="editor-subheading"><h4>Chat messages</h4><span>One line per bubble</span></div><div className="editor-fields">{gift.chatMessages.map((message, index) => <Field key={index} label={`Message ${index + 1}`}><textarea rows={2} value={message} onChange={e => updateGift({ chatMessages: gift.chatMessages.map((item, i) => i === index ? e.target.value : item) })} maxLength={180} /></Field>)}</div>
          </section>

          <section className="editor-card" id="sound"><div className="editor-card-heading"><span>05</span><div><h3>The soundtrack</h3><p>Optional. Music only starts after the visitor presses play.</p></div></div><input ref={audioInput} type="file" accept="audio/*" hidden onChange={handleAudio} /><div className="audio-upload"><div className="audio-icon"><Music2 /></div><div><b>{gift.audioId || gift.audioSrc ? gift.musicTitle : 'No song added yet'}</b><span>{gift.audioId || gift.audioSrc ? 'Your soundtrack is attached.' : 'Choose an audio file to add a personal soundtrack.'}</span></div><button onClick={() => audioInput.current?.click()}>{gift.audioId || gift.audioSrc ? 'Replace song' : 'Choose audio'}</button>{(gift.audioId || gift.audioSrc) && <button className="icon-button" onClick={() => void clearAudio()} aria-label="Remove audio"><Trash2 size={16} /></button>}</div><Field label="Music title"><input value={gift.musicTitle} onChange={e => updateGift({ musicTitle: e.target.value })} maxLength={65} /></Field><Field label="Artist / subtitle"><input value={gift.musicArtist} onChange={e => updateGift({ musicArtist: e.target.value })} maxLength={65} /></Field></section>

          <section className="export-card"><div className="export-icon"><WandSparkles /></div><div className="export-copy"><span className="eyebrow">READY TO PUBLISH?</span><h3>Take your birthday website with you.</h3><p>Export a ZIP with your configuration, photos and audio. Copy its contents into the project’s public folder before deploying.</p></div><button className="export-button" onClick={() => void handleExport()} disabled={exporting}><Download size={17} /> {exporting ? 'Preparing…' : 'Export deployment ZIP'}</button></section>
          {notice && <div className="editor-notice"><Check size={15} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notice">×</button></div>}
          <div className="editor-bottom"><Link to="/" className="back-home"><ArrowLeft size={15} /> Preview your changes</Link><button className="quiet-reset" onClick={() => { localStorage.removeItem('birthday-surprise-config-v1'); window.location.reload(); }}><RefreshCw size={13} /> Reset local edits</button></div>
        </main>
      </div>
    </div>
  );
}
