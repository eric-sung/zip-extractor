'use client';

import { FileText, Folder, Loader2, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileEntry } from '@/lib/types';
import { formatFileSize } from '@/lib/utils';

interface FileListProps {
  files: FileEntry[];
  isExtracting: boolean;
  onDownload: (file: FileEntry) => void;
  className?: string;
}

export function FileList({ files, isExtracting, onDownload, className }: FileListProps) {
  if (files.length === 0) return null;

  const renderFileIcon = (name: string) => {
    const extension = name.split('.').pop()?.toLowerCase() || '';
    
    // Common file type icons could be added here
    return <FileText className="h-5 w-5 text-muted-foreground" />;
  };

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Extracted Files</h3>
        <div className="text-sm text-muted-foreground">
          {files.length} {files.length === 1 ? 'file' : 'files'}
        </div>
      </div>
      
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
