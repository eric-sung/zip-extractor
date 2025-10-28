declare module 'unrar.js' {
  interface FileEntry {
    name: string;
    isDirectory: boolean;
    size: number;
    time: number;
    extraction: Uint8Array;
  }

  interface Extractor {
    extract(options: {
      files?: (entry: { name: string; isDirectory: boolean }) => boolean;
    }): { files: FileEntry[] };
  }

  export function createExtractorFromData(data: ArrayBuffer | Uint8Array): Promise<Extractor>;
  export function createExtractorFromFile(file: string): Promise<Extractor>;
}
