'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import Head from 'next/head';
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

  const handleFilesSelected = useCallback((selectedFiles: File[]) => {
    console.log('Handling selected files:', selectedFiles);
    
    if (selectedFiles.length === 0) {
      setError(null);
      setExtractedFiles([]);
      console.log('No files selected');
      return;
    }
    setError(null);
    setFiles(selectedFiles);
    
    if (selectedFiles.length === 0) {
      setExtractedFiles([]);
      setStatus('idle');
    } else {
      setStatus('extracting');
    }
  }, []);

  // Handle file extraction in a separate effect
  useEffect(() => {
    if (files.length === 0 || status !== 'extracting') return;

    const extractFiles = async () => {
      try {
        const formData = new FormData();
        files.forEach((file) => {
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
    };

    extractFiles();
  }, [files, status]);

  const handleExtract = () => {
    if (files.length === 0) {
      setError('Please select at least one file to extract');
      return;
    }
    setStatus('extracting');
  };

  const handleDownload = async (file: FileEntry) => {
    if (!file.content) return;

    try {
      let blob: Blob;
      
      if (file.isBase64 && typeof file.content === 'string') {
        // 处理 base64 编码的内容
        const byteCharacters = atob(file.content);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        blob = new Blob([byteArray], { type: file.mimeType || 'application/octet-stream' });
      } else if (file.content instanceof ArrayBuffer) {
        // 处理 ArrayBuffer
        blob = new Blob([file.content], { type: file.mimeType || 'application/octet-stream' });
      } else if (typeof file.content === 'string') {
        // 处理普通文本
        blob = new Blob([file.content], { type: file.mimeType || 'text/plain' });
      } else {
        throw new Error('Unsupported file content type');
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

  // Generate JSON-LD structured data
  const pageSchema = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'Online Archive Extractor',
    'description': 'Extract files from ZIP, RAR, and 7Z archives online for free. No installation required.',
    'applicationCategory': 'UtilityApplication',
    'operatingSystem': 'Web Browser',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD'
    },
    'creator': {
      '@type': 'Organization',
      'name': 'Zip Extractor',
      'url': 'https://your-website.com'
    },
    'potentialAction': {
      '@type': 'ExtractAction',
      'target': 'https://your-website.com/api/extract',
      'expectsAcceptanceOf': {
        '@type': 'DigitalDocumentPermission',
        'permissionType': 'extract'
      }
    }
  }), []);

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Head>
        <title>Extract Archive Files | Online ZIP, RAR, 7Z Extractor</title>
        <meta name="description" content="Extract files from ZIP, RAR, and 7Z archives online for free. No installation required." />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
        />
      </Head>
      <main className="container mx-auto px-4 py-6 md:py-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Extract Archive Files
            </h1>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border bg-card p-4 shadow-sm">
              <FileUpload
                onFilesSelected={handleFilesSelected}
                isProcessing={status === 'extracting'}
              />
              {status === 'extracting' && (
                <div className="mt-2 text-center text-sm text-muted-foreground">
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

            <div className="rounded-lg border bg-card p-4 shadow-sm">
              <h2 className="text-lg font-semibold mb-3">
                {extractedFiles.length > 0 ? 'Extracted Files' : 'No Files Extracted'}
              </h2>
              <FileList 
                files={extractedFiles} 
                onDownload={handleDownload}
                isExtracting={status === 'extracting'}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
