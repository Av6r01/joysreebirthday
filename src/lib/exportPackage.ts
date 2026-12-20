import JSZip from 'jszip';
import { getMedia } from './mediaDb';
import type { GiftConfig } from '../types';

function extension(fileName: string, fallback: string) {
  const match = fileName.match(/\.([a-z0-9]{2,5})$/i);
  return match?.[1]?.toLowerCase() ?? fallback;
}

export async function downloadDeploymentPackage(gift: GiftConfig) {
  const zip = new JSZip();
  const exported: GiftConfig = { ...gift, photos: gift.photos.map(photo => ({ ...photo })), audioId: undefined, audioSrc: undefined };
  const mediaFolder = zip.folder('media');

  for (const photo of exported.photos) {
    if (photo.src) continue;
    const media = await getMedia(photo.id);
    if (!media) continue;
    const ext = extension(media.fileName, media.mediaType.split('/')[1] || 'jpg');
    const file = `${photo.id}.${ext}`;
    mediaFolder?.file(file, media.blob);
    photo.src = `/media/${file}`;
    photo.fileName = file;
  }

  if (gift.audioId) {
    const media = await getMedia(gift.audioId);
    if (media) {
      const ext = extension(media.fileName, 'mp3');
      const file = `birthday-song.${ext}`;
      mediaFolder?.file(file, media.blob);
      exported.audioSrc = `/media/${file}`;
      exported.musicTitle = gift.musicTitle || media.fileName;
      exported.audioId = undefined;
    }
  } else if (gift.audioSrc) {
    exported.audioSrc = gift.audioSrc;
  }

  zip.file('gift-config.json', JSON.stringify(exported, null, 2));
  zip.file('DEPLOY-INSTRUCTIONS.txt', `BIRTHDAY SURPRISE: DEPLOYMENT PACKAGE\n\n1. Extract this ZIP.\n2. Copy gift-config.json into your project's public/ folder.\n3. Copy the media/ folder into your project's public/ folder.\n4. Keep the same file names and folder paths.\n5. Run npm install, then npm run build.\n6. Deploy the project folder to Vercel.\n\nThe public website reads /gift-config.json and /media/* at runtime.\nDo not upload private photos or music unless you have permission to publish them.\n`);
  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'birthday-deployment-package.zip';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
