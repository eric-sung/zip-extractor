'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileArchive, Loader2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FileWithPreview extends File {
  preview?: string;
  status: 'uploading' | 'done' | 'error';
  error?: string;
}

interface FileUploadProps {
  onFilesSelected: (files: File[]) => void;
  isProcessing: boolean;
  className?: string;
}

export function FileUpload({ onFilesSelected, isProcessing, className }: FileUploadProps) {
  const [files, setFiles] = useState<FileWithPreview[]>([]);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    // Accept ZIP, RAR, and 7z files
    const validFiles = acceptedFiles.filter(file => 
      file.type === 'application/zip' || 
      file.type === 'application/x-zip-compressed' ||
      file.type === 'application/x-rar-compressed' ||
      file.type === 'application/x-7z-compressed' ||
      file.name.toLowerCase().endsWith('.zip') ||
      file.name.toLowerCase().endsWith('.rar') ||
      file.name.toLowerCase().endsWith('.7z')
    );

    if (validFiles.length === 0) {
      alert('Please upload a valid archive file (ZIP, RAR, or 7Z)');
      return;
    }

    const filesWithPreview = validFiles.map(file => {
      return Object.assign(file, {
        preview: URL.createObjectURL(file),
        status: 'uploading' as const,
      }) as FileWithPreview;
    });
    
    setFiles(filesWithPreview);
    onFilesSelected(validFiles);
  }, [onFilesSelected]);

  const removeFile = (index: number) => {
    setFiles(prevFiles => {
      const newFiles = [...prevFiles];
      const removedFile = newFiles.splice(index, 1)[0];
      if (removedFile.preview) {
        URL.revokeObjectURL(removedFile.preview);
      }
      // Update parent component with remaining files
      onFilesSelected(newFiles);
      return newFiles;
    });
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/zip': ['.zip'],
      'application/x-rar-compressed': ['.rar'],
      'application/x-7z-compressed': ['.7z'],
    },
    maxFiles: 5,
    disabled: isProcessing,
  });

  return (
    <div className={cn('w-full', className)}>
      <div
        {...getRootProps()}
        className={cn(
          'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors',
          isDragActive ? 'border-primary bg-primary/10' : 'border-muted-foreground/25 hover:border-muted-foreground/50',
          isProcessing && 'opacity-50 cursor-not-allowed'
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center space-y-2">
          <Upload className="h-10 w-10 text-muted-foreground" />
          <div className="text-sm text-muted-foreground">
            {isDragActive ? (
              <p>Drop the files here ...</p>
            ) : (
              <div>
                <p className="font-medium">Drag and drop your archive files here, or click to select</p>
                <p className="text-xs mt-1">Supports ZIP, RAR, and 7Z files (max 100MB)</p>
              </div>
            )}
          </div>
          <Button type="button" variant="outline" size="sm" className="mt-2" disabled={isProcessing}>
            Select Files
          </Button>
        </div>
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          <h4 className="text-sm font-medium">Selected Files</h4>
          <div className="space-y-2">
            {files.map((file, index) => (
              <div
                key={`${file.name}-${file.lastModified || 'na'}-${file.size || 'na'}`}
                className="flex items-center justify-between p-3 border rounded-md bg-muted/50"
              >
                <div className="flex items-center space-x-3">
                  <FileArchive className="h-5 w-5 text-muted-foreground" />
                  <div className="text-sm">
                    <p className="font-medium">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {file.status === 'uploading' && 'Uploading...'}
                      {file.status === 'done' && 'Ready to extract'}
                      {file.status === 'error' && file.error}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(index);
                  }}
                  disabled={isProcessing}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
