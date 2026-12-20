import type { StoredMedia } from '../types';

const DB_NAME = 'birthday-surprise-studio';
const STORE_NAME = 'media';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Could not open media storage.'));
  });
}

export async function saveMedia(item: StoredMedia): Promise<void> {
  const db = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(item);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Could not save media.'));
      tx.onabort = () => reject(tx.error ?? new Error('Media save was cancelled.'));
    });
  } finally {
    db.close();
  }
}

export async function getMedia(id: string): Promise<StoredMedia | undefined> {
  const db = await openDatabase();
  try {
    return await new Promise<StoredMedia | undefined>((resolve, reject) => {
      const request = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(id);
      request.onsuccess = () => resolve(request.result as StoredMedia | undefined);
      request.onerror = () => reject(request.error ?? new Error('Could not read media.'));
    });
  } finally {
    db.close();
  }
}

export async function removeMedia(id: string): Promise<void> {
  const db = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Could not delete media.'));
      tx.onabort = () => reject(tx.error ?? new Error('Media deletion was cancelled.'));
    });
  } finally {
    db.close();
  }
}


export async function clearAllMedia(): Promise<void> {
  const db = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Could not clear media storage.'));
      tx.onabort = () => reject(tx.error ?? new Error('Media storage reset was cancelled.'));
    });
  } finally {
    db.close();
  }
}
