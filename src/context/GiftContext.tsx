import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { defaultGift } from '../data/defaultGift';
import { getMedia, removeMedia, saveMedia } from '../lib/mediaDb';
import type { GiftConfig, PhotoItem } from '../types';

const CONFIG_KEY = 'birthday-surprise-config-v3';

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
  return {
    ...defaultGift,
    ...(value ?? {}),
    reasons: Array.isArray(value?.reasons) ? value.reasons : defaultGift.reasons,
    nicknames: Array.isArray(value?.nicknames) ? value.nicknames : defaultGift.nicknames,
    memories: Array.isArray(value?.memories) ? value.memories : defaultGift.memories,
    chatMessages: Array.isArray(value?.chatMessages) ? value.chatMessages : defaultGift.chatMessages,
    notes: Array.isArray(value?.notes) ? value.notes : defaultGift.notes,
    photos: Array.isArray(value?.photos) ? value.photos : defaultGift.photos,
    videos: Array.isArray(value?.videos) ? value.videos : defaultGift.videos,
    highlightReelSrc: typeof value?.highlightReelSrc === 'string' ? value.highlightReelSrc : defaultGift.highlightReelSrc,
    highlightReelPoster: typeof value?.highlightReelPoster === 'string' ? value.highlightReelPoster : defaultGift.highlightReelPoster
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
        additions.push({ id, caption: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '), alt: `A birthday memory: ${file.name}`, mediaType: file.type, fileName: file.name });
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
    setGift(current => ({ ...current, audioId: undefined, audioSrc: undefined }));
  }, [gift.audioId]);

  const value = useMemo(() => ({ gift, updateGift, updateReason, updateMemory, addPhotos, removePhoto, setAudio, clearAudio, mediaUrls, ready }), [gift, updateGift, updateReason, updateMemory, addPhotos, removePhoto, setAudio, clearAudio, mediaUrls, ready]);
  return <GiftContext.Provider value={value}>{children}</GiftContext.Provider>;
}

export function useGift() {
  const value = useContext(GiftContext);
  if (!value) throw new Error('useGift must be used inside GiftProvider.');
  return value;
}
