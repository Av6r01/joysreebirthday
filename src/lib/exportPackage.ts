import JSZip from 'jszip';
import { getMedia } from './mediaDb';
import type { GiftConfig } from '../types';

function extension(fileName: string, fallback: string) {
  const match = fileName.match(/\.([a-z0-9]{2,5})$/i);
  return match?.[1]?.toLowerCase() ?? fallback;
}

async function addStaticPublicAsset(zip: JSZip, source: string | undefined, added: Set<string>) {
  if (!source || !source.startsWith('/media/') || added.has(source)) return;
  const response = await fetch(source);
  if (!response.ok) throw new Error(`Could not include media asset: ${source} (HTTP ${response.status})`);
  const relativePath = source.slice('/media/'.length);
  zip.file(`media/${relativePath}`, await response.blob());
  added.add(source);
}

export async function downloadDeploymentPackage(gift: GiftConfig) {
  const zip = new JSZip();
  const exported: GiftConfig = {
    ...gift,
    photos: gift.photos.map(photo => ({ ...photo })),
    videos: gift.videos.map(video => ({ ...video })),
    audioId: undefined,
    audioSrc: undefined
  };
  const mediaFolder = zip.folder('media');
  const copiedStaticAssets = new Set<string>();

  for (const photo of exported.photos) {
    if (photo.src?.startsWith('/media/')) {
      await addStaticPublicAsset(zip, photo.src, copiedStaticAssets);
      continue;
    }
    if (photo.src) continue;
    const media = await getMedia(photo.id);
    if (!media) throw new Error(`Photo data is missing for ${photo.id}. Export stopped to prevent an incomplete ZIP.`);
    const ext = extension(media.fileName, media.mediaType.split('/')[1] || 'jpg');
    const file = `${photo.id}.${ext}`;
    mediaFolder?.file(file, media.blob);
    photo.src = `/media/${file}`;
    photo.fileName = file;
  }

  for (const video of exported.videos) {
    await addStaticPublicAsset(zip, video.src, copiedStaticAssets);
    await addStaticPublicAsset(zip, video.posterSrc, copiedStaticAssets);
  }
  await addStaticPublicAsset(zip, exported.highlightReelSrc, copiedStaticAssets);
  await addStaticPublicAsset(zip, exported.highlightReelPoster, copiedStaticAssets);

  if (gift.audioId) {
    const media = await getMedia(gift.audioId);
    if (media) {
      const ext = extension(media.fileName, 'mp3');
      const file = `birthday-song.${ext}`;
      mediaFolder?.file(file, media.blob);
      exported.audioSrc = `/media/${file}`;
      exported.musicTitle = gift.musicTitle || media.fileName;
      exported.audioId = undefined;
    } else {
      throw new Error('The selected soundtrack is missing from browser storage. Export stopped.');
    }
  } else if (gift.audioSrc?.startsWith('/audio/')) {
    const response = await fetch(gift.audioSrc);
    if (!response.ok) throw new Error(`Could not include bundled soundtrack: ${gift.audioSrc} (HTTP ${response.status})`);
    zip.file(gift.audioSrc.slice(1), await response.blob());
    exported.audioSrc = gift.audioSrc;
  } else if (gift.audioSrc) {
    exported.audioSrc = gift.audioSrc;
  }

  zip.file('gift-config.json', JSON.stringify(exported, null, 2));
  zip.file('DEPLOY-INSTRUCTIONS.txt', `BIRTHDAY SURPRISE: DEPLOYMENT PACKAGE

1. Extract this ZIP.
2. Copy gift-config.json into your project's public/ folder.
3. Copy the complete media/ folder into your project's public/ folder.
4. If an audio/ folder is included, copy it into public/ as well.
5. Keep the same file names and folder paths.
6. Run npm install, then npm run build.
7. Deploy the project folder to Vercel or another static host.

The public website reads /gift-config.json, /media/* and /audio/* at runtime.
This export includes the selected photos, all configured videos and their posters, the highlight reel and its poster, plus the selected soundtrack.
Do not upload private photos or music unless you have permission to publish them.
`);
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
