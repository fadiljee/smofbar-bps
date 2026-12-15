export interface CompressedImageResult {
  file: File;
  originalBytes: number;
  compressedBytes: number;
  width: number;
  height: number;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

/**
 * Resize image to max 1280px and compress to WebP (fallback JPEG) on the client
 * before uploading, keeping server storage and bandwidth lightweight.
 */
export async function compressImageFile(
  input: File,
  maxDim = 1280,
  quality = 0.78
): Promise<CompressedImageResult> {
  const originalBytes = input.size;

  const imgUrl = URL.createObjectURL(input);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Gagal membaca file gambar.'));
      el.src = imgUrl;
    });

    const origW = img.naturalWidth || img.width;
    const origH = img.naturalHeight || img.height;
    const ratio = Math.min(1, maxDim / Math.max(origW, origH));
    const width = Math.max(1, Math.round(origW * ratio));
    const height = Math.max(1, Math.round(origH * ratio));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return { file: input, originalBytes, compressedBytes: originalBytes, width: origW, height: origH };
    }

    ctx.drawImage(img, 0, 0, width, height);

    const tryBlob = (mime: string) =>
      new Promise<Blob | null>((resolve) => canvas.toBlob((b) => resolve(b), mime, quality));

    let blob = await tryBlob('image/webp');
    let ext = 'webp';
    if (!blob || blob.type !== 'image/webp') {
      blob = await tryBlob('image/jpeg');
      ext = 'jpg';
    }

    if (!blob) {
      return { file: input, originalBytes, compressedBytes: originalBytes, width, height };
    }

    // If compressed result is somehow larger than original and no resize occurred, keep original
    if (blob.size >= originalBytes && ratio === 1) {
      return { file: input, originalBytes, compressedBytes: originalBytes, width, height };
    }

    const baseName = input.name.replace(/\.[^.]+$/, '') || 'bukti';
    const file = new File([blob], `${baseName}.${ext}`, {
      type: blob.type,
      lastModified: Date.now(),
    });

    return {
      file,
      originalBytes,
      compressedBytes: file.size,
      width,
      height,
    };
  } finally {
    URL.revokeObjectURL(imgUrl);
  }
}
