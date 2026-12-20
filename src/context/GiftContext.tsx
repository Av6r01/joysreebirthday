import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { defaultGift } from '../data/defaultGift';
import { getMedia, removeMedia, saveMedia } from '../lib/mediaDb';
import type { GiftConfig, PhotoItem } from '../types';

const CONFIG_KEY = 'birthday-surprise-config-v3';

function upgradeSeventeenthBirthdayCopy(value: string): string {
  return value
    .replace(/\bsweet[-\s]+sixteen\b/gi, 'Sweet Seventeen')
    .replace(/\bsixteenth\b/gi, 'seventeenth')
    .replace(/\bsixteen[- ]year[- ]old\b/gi, 'seventeen-year-old')
    .replace(/\b(sixteen)(?=\s*(?:years?|year-old|birthday|th))\b/gi, 'seventeen')
    .replace(/sweet\s*-?\s*16\b/gi, 'Sweet 17')
    .replace(/\b16th\b/gi, '17th')
    .replace(/\b16[- ]year[- ]old\b/gi, '17-year-old')
    .replace(/\b16\s*years?\s*old\b/gi, '17 years old')
    .replace(/\b16\s*(years?|yrs?\.?)\b/gi, '17 years')
    .replace(/\b16\s*(bochhor|bochor|bosor)\b/gi, '17 bochor')
    .replace(/\bsholo\s+(bochhor|bochor|bosor|tomo|tom)\b/gi, 'shatero $1')
    .replace(/\b16\s*(?:tomo|tom|tho)\b/gi, '17 tomo')
    .replace(/\b16\b/g, '17')
    .replace(/শুভ\s*১৬তম/g, 'শুভ ১৭তম')
    .replace(/১৬তম/g, '১৭তম')
    .replace(/ষোলোতম|ষোলতম/g, 'সতেরোতম')
    .replace(/ষোলো\s*বছর|ষোল\s*বছর/g, 'সতেরো বছর')
    .replace(/১৬\s*বছর/g, '১৭ বছর');
}

type PhotoAddResult = { added: number; skipped: number };

type GiftContextValue = {
  gift: GiftConfig;
  updateGift: (patch: Partial<GiftConfig>) => void;
  updateReason: (index: number, value: string) => void;
  updateMemory: (index: number, patch: Partial<GiftConfig['memories'][number]>) => void;
  addPhotos: (files: FileList | File[]) => Promise<PhotoAddResult>;
  removePhoto: (id: string) => Promise<void>;
  setAudio: (file: File) => Promise<void>;
  clearAudio: () => Promise<void>;
  mediaUrls: Record<string, string>;
  ready: boolean;
};

const GiftContext = createContext<GiftContextValue | null>(null);

function cleanConfig(value: Partial<GiftConfig> | null): GiftConfig {
  const source = value ?? {};
  const copy = (item: unknown, fallback: string) => upgradeSeventeenthBirthdayCopy(typeof item === 'string' ? item : fallback);
  const notes = Array.isArray(source.notes) && source.notes.length > 0 ? source.notes.map((note, index) => {
    const fallback = defaultGift.notes[index % defaultGift.notes.length];
    return {
      ...fallback,
      ...note,
      label: copy(note?.label, fallback.label),
      title: copy(note?.title, fallback.title),
      text: copy(note?.text, fallback.text),
      english: copy(note?.english, fallback.english ?? ''),
      banglish: copy(note?.banglish, fallback.banglish ?? '')
    };
  }) : defaultGift.notes;
  const memories = Array.isArray(source.memories) && source.memories.length > 0 ? source.memories.map((memory, index) => {
    const fallback = defaultGift.memories[index % defaultGift.memories.length];
    return {
      ...fallback,
      ...memory,
      year: copy(memory?.year, fallback.year),
      title: copy(memory?.title, fallback.title),
      text: copy(memory?.text, fallback.text)
    };
  }) : defaultGift.memories;

  return {
    ...defaultGift,
    ...source,
    age: 17,
    eyebrow: copy(source.eyebrow, defaultGift.eyebrow),
    headline: copy(source.headline, defaultGift.headline),
    subtitle: copy(source.subtitle, defaultGift.subtitle),
    openingNote: copy(source.openingNote, defaultGift.openingNote),
    intro: copy(source.intro, defaultGift.intro),
    memoryIntroTitle: copy(source.memoryIntroTitle, defaultGift.memoryIntroTitle),
    memoryIntro: copy(source.memoryIntro, defaultGift.memoryIntro),
    letterTitle: copy(source.letterTitle, defaultGift.letterTitle),
    letter: copy(source.letter, defaultGift.letter),
    closingTitle: copy(source.closingTitle, defaultGift.closingTitle),
    closingText: copy(source.closingText, defaultGift.closingText),
    closingSignature: copy(source.closingSignature, defaultGift.closingSignature),
    musicTitle: copy(source.musicTitle === 'ঐচ্ছিক জন্মদিনের সুর' || source.musicTitle === 'তোমার জন্য একটি গান' ? defaultGift.musicTitle : source.musicTitle, defaultGift.musicTitle),
    musicArtist: copy(source.musicArtist === 'নিজের অনুমোদিত অডিও যোগ করো' || source.musicArtist === 'YouTube soundtrack' ? defaultGift.musicArtist : source.musicArtist, defaultGift.musicArtist),
    audioSrc: typeof source.audioSrc === 'string' && source.audioSrc.trim() ? source.audioSrc : defaultGift.audioSrc,
    reasons: Array.isArray(source.reasons) ? source.reasons.map((item, index) => copy(item, defaultGift.reasons[index % defaultGift.reasons.length])) : defaultGift.reasons,
    nicknames: Array.isArray(source.nicknames) ? source.nicknames.map((item, index) => copy(item, defaultGift.nicknames[index % defaultGift.nicknames.length])) : defaultGift.nicknames,
    chatMessages: Array.isArray(source.chatMessages) ? source.chatMessages.map((item, index) => copy(item, defaultGift.chatMessages[index % defaultGift.chatMessages.length])) : defaultGift.chatMessages,
    memories,
    notes,
    photos: Array.isArray(source.photos) ? source.photos : defaultGift.photos,
    videos: Array.isArray(source.videos) ? source.videos : defaultGift.videos,
    highlightReelSrc: typeof source.highlightReelSrc === 'string' ? source.highlightReelSrc : defaultGift.highlightReelSrc,
    highlightReelPoster: typeof source.highlightReelPoster === 'string' ? source.highlightReelPoster : defaultGift.highlightReelPoster
  };
}

export function GiftProvider({ children }: { children: ReactNode }) {
  const [gift, setGift] = useState<GiftConfig>(defaultGift);
  const [mediaUrls, setMediaUrls] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      let imported: Partial<GiftConfig> | null = null;
      try {
        const response = await fetch('/gift-config.json', { cache: 'no-store' });
        if (response.ok) imported = await response.json() as Partial<GiftConfig>;
      } catch { /* A fresh development project has no exported config yet. */ }
      let saved: Partial<GiftConfig> | null = null;
      try {
        const raw = localStorage.getItem(CONFIG_KEY);
        if (raw) saved = JSON.parse(raw) as Partial<GiftConfig>;
      } catch { try { localStorage.removeItem(CONFIG_KEY); } catch { /* Storage may be disabled in this browser. */ } }
      if (alive) {
        setGift(cleanConfig(saved ?? imported));
        setReady(true);
      }
    })();
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(CONFIG_KEY, JSON.stringify(gift)); } catch { /* The experience remains usable without local autosave. */ }
  }, [gift, ready]);

  const customPhotoIds = gift.photos
    .filter(photo => !photo.src)
    .map(photo => photo.id)
    .sort()
    .join('|');

  useEffect(() => {
    let alive = true;
    const created: string[] = [];
    const photoIds = customPhotoIds ? customPhotoIds.split('|') : [];
    const ids = [...photoIds, ...(gift.audioId ? [gift.audioId] : [])];
    setMediaUrls({});
    Promise.all(ids.map(async id => {
      try {
        const item = await getMedia(id);
        if (item) return { id, blob: item.blob };
      } catch { /* A missing or unavailable local item should not break the page. */ }
      return null;
    })).then(entries => {
      if (!alive) return;
      const next: Record<string, string> = {};
      entries.forEach(entry => {
        if (entry) {
          const url = URL.createObjectURL(entry.blob);
          created.push(url);
          next[entry.id] = url;
        }
      });
      setMediaUrls(next);
    });
    return () => { alive = false; created.forEach(URL.revokeObjectURL); };
  }, [customPhotoIds, gift.audioId]);

  const updateGift = useCallback((patch: Partial<GiftConfig>) => {
    setGift(current => ({ ...current, ...patch }));
  }, []);

  const updateReason = useCallback((index: number, value: string) => {
    setGift(current => ({ ...current, reasons: current.reasons.map((reason, i) => i === index ? value : reason) }));
  }, []);

  const updateMemory = useCallback((index: number, patch: Partial<GiftConfig['memories'][number]>) => {
    setGift(current => ({ ...current, memories: current.memories.map((memory, i) => i === index ? { ...memory, ...patch } : memory) }));
  }, []);

  const addPhotos = useCallback(async (files: FileList | File[]): Promise<PhotoAddResult> => {
    const additions: PhotoItem[] = [];
    let skipped = 0;
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/') || file.size > 12 * 1024 * 1024) { skipped += 1; continue; }
      const id = `photo-${crypto.randomUUID()}`;
      try {
        await saveMedia({ id, blob: file, fileName: file.name, mediaType: file.type });
        additions.push({ id, caption: 'স্মৃতির ছবি', alt: `A birthday memory: ${file.name}`, mediaType: file.type, fileName: file.name });
      } catch {
        skipped += 1;
      }
    }
    if (additions.length) setGift(current => ({ ...current, photos: [...current.photos, ...additions] }));
    return { added: additions.length, skipped };
  }, []);

  const removePhoto = useCallback(async (id: string) => {
    await removeMedia(id);
    setGift(current => ({ ...current, photos: current.photos.filter(photo => photo.id !== id) }));
  }, []);

  const setAudio = useCallback(async (file: File) => {
    if (!file.type.startsWith('audio/')) throw new Error('Choose an audio file.');
    if (file.size > 25 * 1024 * 1024) throw new Error('Audio files must be 25 MB or smaller.');
    const id = `audio-${crypto.randomUUID()}`;
    const previousId = gift.audioId;
    await saveMedia({ id, blob: file, fileName: file.name, mediaType: file.type });
    setGift(current => ({ ...current, audioId: id, audioSrc: undefined, musicTitle: file.name.replace(/\.[^.]+$/, '') }));
    if (previousId) {
      try { await removeMedia(previousId); }
      catch { /* Keep the new audio active; a failed cleanup only leaves an unused old record. */ }
    }
  }, [gift.audioId]);

  const clearAudio = useCallback(async () => {
    if (gift.audioId) await removeMedia(gift.audioId);
    setGift(current => ({ ...current, audioId: undefined, audioSrc: defaultGift.audioSrc, musicTitle: defaultGift.musicTitle, musicArtist: defaultGift.musicArtist }));
  }, [gift.audioId]);

  const value = useMemo(() => ({ gift, updateGift, updateReason, updateMemory, addPhotos, removePhoto, setAudio, clearAudio, mediaUrls, ready }), [gift, updateGift, updateReason, updateMemory, addPhotos, removePhoto, setAudio, clearAudio, mediaUrls, ready]);
  return <GiftContext.Provider value={value}>{children}</GiftContext.Provider>;
}

export function useGift() {
  const value = useContext(GiftContext);
  if (!value) throw new Error('useGift must be used inside GiftProvider.');
  return value;
}
