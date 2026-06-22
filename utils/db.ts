export interface DownloadItem {
  id: string;
  video_id: string;
  title: string;
  thumbnail: string;
  channel: string;
  duration: number;
  format_id: string;
  format_note: string;
  ext: string;
  file_size: number;
  status: 'pending' | 'downloading' | 'completed' | 'failed' | 'cancelled';
  progress: number;
  speed: string;
  file_path?: string;
  error?: string;
  created_at: string;
}

// Preserve in-memory download records across Hot Module Reloads in Next.js development
const globalForDb = global as unknown as {
  inMemoryDownloads: Map<string, DownloadItem>;
};

export const inMemoryDownloads = globalForDb.inMemoryDownloads || new Map<string, DownloadItem>();

if (process.env.NODE_ENV !== 'production') {
  globalForDb.inMemoryDownloads = inMemoryDownloads;
}

export async function initDb(): Promise<void> {
  // No-op: No physical database file to initialize
}

export async function getAllDownloads(): Promise<DownloadItem[]> {
  return Array.from(inMemoryDownloads.values()).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function getDownloadById(id: string): Promise<DownloadItem | undefined> {
  return inMemoryDownloads.get(id);
}

export async function insertDownload(download: DownloadItem): Promise<void> {
  inMemoryDownloads.set(download.id, download);
}

export async function updateDownload(
  id: string,
  fields: Partial<Omit<DownloadItem, 'id' | 'created_at'>>
): Promise<void> {
  const download = inMemoryDownloads.get(id);
  if (download) {
    inMemoryDownloads.set(id, { ...download, ...fields });
  }
}

export async function deleteDownload(id: string): Promise<void> {
  inMemoryDownloads.delete(id);
}
