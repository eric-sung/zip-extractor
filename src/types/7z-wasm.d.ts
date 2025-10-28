declare module '7z-wasm' {
  class SevenZ {
    constructor();
    init(): Promise<void>;
    extract(archivePath: string, outputPath: string): Promise<{ status: number }>;
  }
  
  export default SevenZ;
}
