import { Button } from '@/components/ui/button';
import { FileX } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-md mx-auto space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-destructive/10 text-destructive">
          <FileX className="h-10 w-10" />
        </div>
        
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">404 - Page Not Found</h1>
        
        <p className="text-lg text-muted-foreground">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button asChild>
            <Link href="/" className="inline-flex items-center gap-2">
              Go back home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/extract" className="inline-flex items-center gap-2">
              Extract Files
            </Link>
          </Button>
        </div>
        
        <p className="text-sm text-muted-foreground pt-8">
          Need help?{' '}
          <Link href="/contact" className="text-primary hover:underline">
            Contact support
          </Link>
        </p>
      </div>
    </div>
  );
}
