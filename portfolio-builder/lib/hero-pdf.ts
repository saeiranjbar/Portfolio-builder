export function pdfSource(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const source = value.trim();
  if (source.startsWith('data:application/pdf;base64,')) {
    const data = source.slice('data:application/pdf;base64,'.length);
    if (data.length > 4 * Math.ceil(1024 * 1024 / 3) || data.length % 4 !== 0 ||
      !/^JVBERi0[A-Za-z0-9+/]*={0,2}$/.test(data)) return null;
    return source;
  }
  if (/^\/uploads\/[\w.-]+\.pdf$/i.test(source)) return source;
  try {
    const url = new URL(source);
    if (url.protocol !== 'https:' || url.username || url.password || !/\.pdf$/i.test(url.pathname)) return null;
    return url.href;
  } catch { return null; }
}

// True when the URL came from /api/upload: a local /uploads path, an embedded
// data URL, or a file in the Vercel Blob store under /uploads/.
export function isUploadedPdfUrl(value: string): boolean {
  if (value.startsWith('data:') || value.startsWith('/uploads/')) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname.endsWith('.blob.vercel-storage.com') && url.pathname.startsWith('/uploads/');
  } catch { return false; }
}

export function pdfHeight(value?: number): number {
  return Number.isFinite(value) ? Math.min(1600, Math.max(240, value!)) : 600;
}

export function pdfWidth(value?: number): number {
  // Default 67% ≈ the same on-page width as the older 60% default: the PDF
  // tile box is ~90% of the canvas (a travel band for x-snapping), and the
  // reader width is a % of that box.
  return Number.isFinite(value) ? Math.min(100, Math.max(20, value!)) : 67;
}

// PDF upload limit — keep in sync with MAX_IMAGE_BYTES in app/api/upload/route.ts
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export async function uploadPdfFile(file: File): Promise<string> {
  const header = new Uint8Array(await file.slice(0, 5).arrayBuffer());
  if (String.fromCharCode(...header) !== '%PDF-') throw new Error('Please choose a valid PDF file.');
  if (file.size > MAX_UPLOAD_BYTES) throw new Error(`PDF is too large (${(file.size / 1048576).toFixed(1)}MB, limit ${MAX_UPLOAD_BYTES / 1048576}MB).`);
  const formData = new FormData();
  formData.append('file', file);
  const response = await fetch('/api/upload', { method: 'POST', body: formData });
  if (!response.ok) {
    // Surface WHY: the old generic text hid expired sessions, oversized bodies
    // rejected by the host, and dev-server reload interrupts alike. Server
    // errors arrive as JSON; platform errors (413 etc.) arrive as text/HTML.
    const text = await response.text().catch(() => '');
    let detail = '';
    try { detail = (JSON.parse(text).error as string) || ''; } catch { detail = text.replace(/<[^>]*>/g, ' ').trim().slice(0, 90); }
    throw new Error(`Upload failed (HTTP ${response.status})${detail ? ': ' + detail : '. Please try again.'}`);
  }
  const data = await response.json().catch(() => ({} as { url?: string }));
  if (!data.url) throw new Error('Upload failed: the server accepted the file but returned no URL.');
  return data.url;
}
