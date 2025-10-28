'use client';

import { useState, useCallback } from 'react';
import { FileArchive, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileUpload } from '@/components/file-upload/file-upload';
import { FileList } from '@/components/file-list/file-list';
import { FileEntry, ExtractStatus } from '@/lib/types';

export default function Home() {
  const [files, setFiles] = useState<File[]>([]);
  const [extractedFiles, setExtractedFiles] = useState<FileEntry[]>([]);
  const [status, setStatus] = useState<ExtractStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = useCallback((selectedFiles: File[]) => {
    setFiles(selectedFiles);
    setError(null);
  }, []);

  const handleExtract = async () => {
    if (files.length === 0) {
      setError('Please select at least one file to extract');
      return;
    }

    setStatus('extracting');
    setError(null);

    try {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append('files', file);
      });

      const response = await fetch('/api/extract', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to extract files');
      }

      const result = await response.json();
      if (result.success && result.files) {
        setExtractedFiles(result.files);
        setStatus('success');
      } else {
        throw new Error(result.error || 'Failed to extract files');
      }
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  };

  const handleDownload = async (file: FileEntry) => {
    if (!file.content) return;

    try {
      let blob: Blob;
      
      if (file.content instanceof ArrayBuffer) {
        blob = new Blob([file.content]);
      } else {
        blob = new Blob([file.content], { type: 'text/plain' });
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (err) {
      setError('Failed to download file');
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Online Archive Extractor
            </h1>
            <p className="mt-2 text-muted-foreground">
              Extract files from ZIP, RAR, and 7Z archives in your browser
            </p>
          </div>

          <div className="space-y-8">
            <div className="rounded-lg border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">Upload Archive</h2>
                  <p className="text-sm text-muted-foreground">
                    Select or drop your archive files here
                  </p>
                </div>
                {files.length > 0 && (
                  <Button
                    onClick={handleExtract}
                    disabled={status === 'extracting'}
                    className="gap-2"
                  >
                    {status === 'extracting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Extracting...
                      </>
                    ) : (
                      <>
                        <FileArchive className="h-4 w-4" />
                        Extract Files
                      </>
                    )}
                  </Button>
                )}
              </div>

              <FileUpload
                onFilesSelected={handleFilesSelected}
                isProcessing={status === 'extracting'}
              />

              {error && (
                <div className="mt-4 rounded-md bg-destructive/10 p-4 text-destructive">
                  <p>{error}</p>
                </div>
              )}
            </div>

            {status !== 'idle' && (
              <div className="rounded-lg border bg-card p-6 shadow-sm">
                <FileList
                  files={extractedFiles}
                  isExtracting={status === 'extracting'}
                  onDownload={handleDownload}
                />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
