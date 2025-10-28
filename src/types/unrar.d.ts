declare module 'node-unrar-js' {
  interface FileHeader {
    name: string;
    flags: {
      encrypted: boolean;
      directory: boolean;
      [key: string]: boolean;
    };
    packSize: number;
    unpSize: number;
    hostOS: string;
    fileCRC: string;
    fileTime: string;
    extract: () => Uint8Array;
  }

  interface Extractor {
    extract({ files }: { files: string[] }): { files: FileHeader[] };
    getFileList(): FileHeader[];
    getFileData(): ArrayBuffer;
  }

  interface ExtractorFromDataOptions {
    wasmBinary?: ArrayBuffer;
    data: ArrayBuffer | Uint8Array;
  }

  export function createExtractorFromData(options: ExtractorFromDataOptions): Promise<Extractor>;
  export function createExtractorFromFile(options: { wasmBinary?: ArrayBuffer; filepath: string }): Promise<Extractor>;
}
