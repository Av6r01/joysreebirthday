export type ThemeId = 'rose' | 'lavender' | 'midnight' | 'peach';

export interface PhotoItem {
  id: string;
  caption: string;
  alt: string;
  src?: string;
  mediaType?: string;
  fileName?: string;
}

export interface VideoItem {
  id: string;
  caption: string;
  src?: string;
  poster?: string;
  mediaType?: string;
  fileName?: string;
}

export interface GiftConfig {
  recipient: string;
  age: number;
  birthday: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  intro: string;
  letterTitle: string;
  letter: string;
  reasons: string[];
  nicknames: string[];
  memories: { year: string; title: string; text: string }[];
  chatMessages: string[];
  photos: PhotoItem[];
  videos: VideoItem[];
  highlightReelSrc?: string;
  theme: ThemeId;
  musicTitle: string;
  musicArtist: string;
  audioId?: string;
  audioSrc?: string;
}

export interface StoredMedia {
  id: string;
  blob: Blob;
  fileName: string;
  mediaType: string;
}
