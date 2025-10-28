export interface FileEntry {
  name: string;
  path: string;
  size?: number;
  isDirectory: boolean;
  content?: ArrayBuffer | string;
  isBase64?: boolean;
  mimeType?: string;
  children?: FileEntry[];
}

export interface ExtractResult {
  success: boolean;
  message?: string;
  files?: FileEntry[];
  error?: string;
  originalName?: string;
}

export type ExtractStatus = 'idle' | 'extracting' | 'success' | 'error';
