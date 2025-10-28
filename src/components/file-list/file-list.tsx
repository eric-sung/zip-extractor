'use client';

import { useState } from 'react';
import { FileText, Folder, Loader2, Download, List, Grid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileEntry } from '@/lib/types';
import { formatFileSize } from '@/lib/utils';
import Image from 'next/image';

interface FileListProps {
  files: FileEntry[];
  isExtracting: boolean;
  onDownload: (file: FileEntry) => void;
  className?: string;
}

// Supported image extensions for preview
const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'ico'];

export function FileList({ files, isExtracting, onDownload, className }: FileListProps) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  
  if (files.length === 0) return null;
  
  // Get image content with proper MIME type
  const getImageContent = (file: FileEntry) => {
    if (!file.content) return null;
    
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!IMAGE_EXTENSIONS.includes(ext)) return null;
    
    try {
      if (file.isBase64) {
        // If it's already marked as base64 and has a MIME type
        if (file.mimeType) {
          return `data:${file.mimeType};base64,${file.content}`;
        }
        // Fallback to extension-based MIME type
        return `data:image/${ext};base64,${file.content}`;
      } else if (typeof file.content === 'string') {
        // If it's a string but not base64 encoded
        return `data:image/${ext};base64,${btoa(unescape(encodeURIComponent(file.content)))}`;
      }
    } catch (error) {
      console.error('Error processing image:', file.name, error);
    }
    return null;
  };

  const renderFileIcon = (name: string) => {
    const extension = name.split('.').pop()?.toLowerCase() || '';
    
    // Common file type icons could be added here
    return <FileText className="h-5 w-5 text-muted-foreground" />;
  };

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold"></h3>
        <div className="flex items-center gap-2">
          <div className="text-sm text-muted-foreground mr-4">
            {files.length} {files.length === 1 ? 'file' : 'files'}
          </div>
          <div className="flex border rounded-md p-0.5">
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      {viewMode === 'list' ? (
        <div className="border rounded-lg overflow-hidden">
          <div className="bg-muted/50 px-4 py-2 border-b flex items-center">
            <div className="w-8"></div>
            <div className="flex-1 font-medium">Name</div>
            <div className="w-32 text-right font-medium">Size</div>
            <div className="w-20"></div>
          </div>
          
          <div className="divide-y">
            {files.map((file, index) => (
              <div key={index} className="flex items-center px-4 py-3 hover:bg-muted/30">
                <div className="w-8 flex justify-center">
                  {file.isDirectory ? (
                    <Folder className="h-5 w-5 text-yellow-500" />
                  ) : (
                    renderFileIcon(file.name)
                  )}
                </div>
                <div className="flex-1 truncate ml-2">
                  <div className="font-medium truncate">{file.name}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {file.path}
                  </div>
                </div>
                <div className="w-32 text-right text-sm text-muted-foreground">
                  {file.size ? formatFileSize(file.size) : '-'}
                </div>
                <div className="w-20 flex justify-end">
                  {!file.isDirectory && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onDownload(file)}
                      disabled={isExtracting}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {files.map((file, index) => (
            <div 
              key={index} 
              className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-3">
                {(() => {
                  const imageSrc = getImageContent(file);
                  const fileExt = file.name.split('.').pop()?.toLowerCase() || '';
                  
                  if (!imageSrc) {
                    return (
                      <div className="relative aspect-square bg-muted rounded-md mb-2 flex items-center justify-center">
                        <FileText className="h-12 w-12 text-muted-foreground" />
                      </div>
                    );
                  }
                  
                  console.log('Rendering image:', file.name, {
                    type: typeof file.content,
                    isBase64: file.isBase64,
                    mimeType: file.mimeType,
                    size: file.size
                  });
                  
                  return (
                    <div className="relative aspect-square bg-muted rounded-md mb-2 overflow-hidden">
                      {fileExt === 'ico' ? (
                        // Special handling for ICO files
                        <img 
                          src={imageSrc}
                          alt={file.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            console.error('Error loading ICO image:', file.name, e);
                            const target = e.target as HTMLImageElement;
                            target.onerror = null;
                            target.src = '';
                          }}
                        />
                      ) : (
                        <Image
                          src={imageSrc}
                          alt={file.name}
                          fill
                          className="object-contain"
                          unoptimized={true}
                          onError={(e) => {
                            console.error('Error loading image:', file.name, e);
                            const target = e.target as HTMLImageElement;
                            target.onerror = null;
                            target.src = '';
                          }}
                        />
                      )}
                    </div>
                  );
                })()}
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{file.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {file.size ? formatFileSize(file.size) : '-'}
                    </div>
                  </div>
                  {!file.isDirectory && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 ml-2 shrink-0"
                      onClick={() => onDownload(file)}
                      disabled={isExtracting}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {isExtracting && (
        <div className="mt-4 flex items-center justify-center text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin mr-2" />
          <span>Extracting files...</span>
        </div>
      )}
    </div>
  );
}

function cn(...classes: Array<string | undefined | boolean>) {
  return classes.filter(Boolean).join(' ');
}
