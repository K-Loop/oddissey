export const MAX_STORAGE_BYTES = 3 * 1024 * 1024 * 1024; // 3 GB

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export function formatStorageSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

/**
 * Browser fallback: converts any image file to WebP using Canvas without
 * breaking pixels (no upscaling, quality >= 0.78).
 */
async function compressImageInBrowserToWebp(file) {
  const bitmap = await createImageBitmap(file);
  const maxDim = 1600;
  let { width, height } = bitmap;
  if (width > maxDim || height > maxDim) {
    const ratio = Math.min(maxDim / width, maxDim / height);
    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();

  const qualities = [0.86, 0.82, 0.78];
  let bestBlob = null;
  for (const q of qualities) {
    // eslint-disable-next-line no-await-in-loop
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', q));
    if (!blob) continue;
    bestBlob = blob;
    if (blob.size <= 450 * 1024) break;
  }

  if (!bestBlob) {
    throw new Error('Could not convert image to WebP');
  }

  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read compressed WebP'));
    reader.readAsDataURL(bestBlob);
  });

  return { dataUrl, bytes: bestBlob.size };
}

/**
 * Uploads any image file, automatically converting & compressing it to WebP
 * while enforcing the 3 GB storage cap.
 */
export async function uploadAndCompressToWebp(file, token) {
  if (!file) throw new Error('No file selected');

  const authToken = token || (typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('oddissey_admin_token') : '');

  // 1. Try live Express + sharp backend if running
  try {
    const formData = new FormData();
    formData.append('image', file);
    const res = await fetch(`${API_BASE}/api/upload`, {
      method: 'POST',
      headers: authToken ? { 'x-admin-token': authToken } : {},
      body: formData,
    });
    if (res.ok) {
      const payload = await res.json();
      window.dispatchEvent(new Event('oddissey-storage-updated'));
      return {
        url: payload.url.startsWith('/') ? `${API_BASE}${payload.url}` : payload.url,
        bytes: payload.bytes,
        backend: true,
      };
    }
    if (res.status === 413) {
      const err = await res.json();
      throw new Error(err.error || '3 GB storage limit reached');
    }
  } catch (err) {
    if (err.message?.includes('3 GB')) throw err;
    // Backend not reachable (Netlify static mode) — fall back to browser WebP compression
  }

  // 2. Client-side WebP conversion & compression
  const { dataUrl, bytes } = await compressImageInBrowserToWebp(file);
  const currentRaw = localStorage.getItem('oddissey_admin_demo_db_v2') || '';
  const currentBytes = new Blob([currentRaw]).size;
  if (currentBytes + bytes > MAX_STORAGE_BYTES) {
    throw new Error('3 GB storage limit reached. Delete unused items first.');
  }

  window.dispatchEvent(new Event('oddissey-storage-updated'));
  return { url: dataUrl, bytes, backend: false };
}

/**
 * Physically deletes an uploaded image from the Express backend's uploads folder
 * when an item is deleted or its image is replaced.
 */
export async function deleteUploadedFileIfBackend(imageUrl, token) {
  if (!imageUrl || typeof imageUrl !== 'string') return;
  if (!imageUrl.includes('/uploads/')) return;
  const authToken = token || (typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('oddissey_admin_token') : '');
  try {
    await fetch(`${API_BASE}/api/upload`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { 'x-admin-token': authToken } : {}),
      },
      body: JSON.stringify({ url: imageUrl }),
    });
  } catch {
    // Ignore if backend is offline (static Netlify mode)
  } finally {
    window.dispatchEvent(new Event('oddissey-storage-updated'));
  }
}
