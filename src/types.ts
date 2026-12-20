export type ThemeId = 'rose' | 'lavender' | 'midnight' | 'peach';

export interface PhotoItem {
  id: string;
  caption: string;
  alt: string;
  src?: string;
  mediaType?: string;
  fileName?: string;
  category?: string;
  isOptional?: boolean;
}

export interface VideoItem {
  id: string;
  caption: string;
  alt: string;
  src: string;
  posterSrc: string;
}

export interface GiftConfig {
  recipient: string;
  age: number;
  birthday: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  openingNote: string;
  intro: string;
  memoryIntroTitle: string;
  memoryIntro: string;
  notes: { label: string; title: string; text: string; sticker: string; english?: string; banglish?: string }[];
  closingTitle: string;
  closingText: string;
  closingSignature: string;
  letterTitle: string;
  letter: string;
  reasons: string[];
  nicknames: string[];
  memories: { year: string; title: string; text: string }[];
  chatMessages: string[];
  photos: PhotoItem[];
  videos: VideoItem[];
  highlightReelSrc: string;
  highlightReelPoster: string;
  theme: ThemeId;
  musicTitle: string;
  musicArtist: string;
  youtubeUrl?: string;
  audioId?: string;
  audioSrc?: string;
}

export interface StoredMedia {
  id: string;
  blob: Blob;
  fileName: string;
  mediaType: string;
}
