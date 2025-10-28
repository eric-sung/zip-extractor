'use client';

import { useState, useCallback } from 'react';
import { FileArchive, Download, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileUpload } from '@/components/file-upload/file-upload';
import { FileList } from '@/components/file-list/file-list';
import { FileEntry, ExtractStatus } from '@/lib/types';
import Link from 'next/link';

export default function ExtractPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [extractedFiles, setExtractedFiles] = useState<FileEntry[]>([]);
  const [status, setStatus] = useState<ExtractStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = useCallback(async (selectedFiles: File[]) => {
    if (selectedFiles.length === 0) return;
    
    console.log('Handling selected files:', selectedFiles);
    setFiles(selectedFiles);
    setError(null);
    setExtractedFiles([]);
    setStatus('extracting');

    try {
      const formData = new FormData();
      selectedFiles.forEach((file) => {
        formData.append('files', file);
        console.log(`Added file to form data: ${file.name} (${file.size} bytes, ${file.type})`);
      });

      console.log('Sending extraction request...');
      const response = await fetch('/api/extract', {
        method: 'POST',
        body: formData,
      });

      console.log('Response status:', response.status);
      const responseData = await response.json().catch(() => ({}));
      console.log('Response data:', responseData);

      if (!response.ok) {
        throw new Error(responseData.error || 'Failed to extract files');
      }

      if (responseData.success && responseData.results) {
        const failedExtractions = responseData.results.filter((r: any) => !r.success);
        if (failedExtractions.length > 0) {
          const errorMessages = failedExtractions
            .map((f: any) => `Failed to extract ${f.originalName}: ${f.error}`)
            .join('\n');
          throw new Error(errorMessages);
        }

        const allExtractedFiles = responseData.results.flatMap((r: any) => 
          r.success ? r.files : []
        );
        
        console.log(`Successfully extracted ${allExtractedFiles.length} files`);
        setExtractedFiles(allExtractedFiles);
        setStatus('success');
      } else {
        throw new Error(responseData.error || 'No extraction results found');
      }
    } catch (err) {
      console.error('Extraction error:', err);
      setStatus('error');
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  }, []);

  const handleExtract = async () => {
    if (files.length === 0) {
      setError('Please select at least one file to extract');
      return;
    }

    setStatus('extracting');
    setError(null);
    setExtractedFiles([]);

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
        const error = await response.json().catch(() => ({}));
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
          <div className="mb-6">
            <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Home
            </Link>
          </div>
          
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Extract Archive Files
            </h1>
            <p className="mt-2 text-muted-foreground">
              Upload and extract files from ZIP, RAR, and 7Z archives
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
              {status === 'extracting' && (
                <div className="mt-4 text-center text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin inline-block mr-2" />
                  Extracting files...
                </div>
              )}

              {error && (
                <div className="mt-4 rounded-md bg-destructive/10 p-4 text-destructive">
                  <p>{error}</p>
                </div>
              )}
            </div>

            {status !== 'idle' && (
              <div className="rounded-lg border bg-card p-6 shadow-sm">
                <h2 className="mb-4 text-xl font-semibold">
                  Extracted Files
                </h2>
                <FileList 
                  files={extractedFiles} 
                  onDownload={handleDownload}
                  isExtracting={status === 'extracting'}
                />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
