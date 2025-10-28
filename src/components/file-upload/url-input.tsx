'use client';

import { useState } from 'react';
import { Download, Loader2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface UrlInputProps {
  onUrlSubmit: (url: string) => Promise<void>;
  isProcessing: boolean;
  className?: string;
}

export function UrlInput({ onUrlSubmit, isProcessing, className }: UrlInputProps) {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a valid URL');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      await onUrlSubmit(url.trim());
      setUrl('');
    } catch (err) {
      setError('Failed to download file. Please check the URL and try again.');
      console.error('Error downloading file:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn('w-full', className)}>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
        <div className="flex w-full items-center space-x-2">
          <div className="relative flex-1">
            <Input
              type="url"
              placeholder="Enter file URL (ZIP, RAR, 7Z)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isProcessing || isLoading}
              className={cn(
                'pr-10',
                error && 'border-destructive focus-visible:ring-destructive'
              )}
            />
            {url && (
              <button
                type="button"
                onClick={() => setUrl('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                disabled={isProcessing || isLoading}
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Button
            type="submit"
            size="sm"
            disabled={!url.trim() || isProcessing || isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Downloading...
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Download
              </>
            )}
          </Button>
        </div>
        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}
        <p className="text-xs text-muted-foreground">
          Supports direct download links to ZIP, RAR, and 7Z files
        </p>
      </form>
    </div>
  );
}
