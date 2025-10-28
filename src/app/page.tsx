'use client';

import { useMemo } from 'react';
import Head from 'next/head';
import { FileArchive, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  // Generate JSON-LD structured data for the home page
  const pageSchema = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'Online Archive Extractor',
    'description': 'Free online tool to extract ZIP, RAR, and 7Z archives. No installation required, works directly in your browser.',
    'applicationCategory': 'UtilityApplication',
    'operatingSystem': 'Web Browser',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD',
      'description': 'Free online archive extraction service'
    },
    'creator': {
      '@type': 'Organization',
      'name': 'Zip Extractor',
      'url': 'https://your-website.com'
    },
    'featureList': [
      'Extract ZIP, RAR, and 7Z files',
      'No installation required',
      'Secure and private',
      'Fast processing',
      'Free to use'
    ],
    'screenshot': 'https://your-website.com/screenshot.jpg',
    'applicationSubCategory': 'File Compression/Decompression',
    'browserRequirements': 'Requires JavaScript. Works in all modern browsers.'
  }), []);

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Head>
        <title>Free Online Archive Extractor - ZIP, RAR, 7Z File Extraction</title>
        <meta name="description" content="Free online tool to extract ZIP, RAR, and 7Z archives. No installation required, works directly in your browser." />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
        />
      </Head>
      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <FileArchive className="h-4 w-4 mr-2" />
            Fast, Secure & Easy to Use
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
            Extract Archive Files in Seconds
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
            Free online tool to extract ZIP, RAR, and 7Z archives. No installation required, works directly in your browser.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" asChild className="gap-2">
              <Link href="/extract">
                Extract Files Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="#features">
                Learn More
              </Link>
            </Button>
          </div>
        </div>

        <div id="features" className="mt-24 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Archive Extractor?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Easy to Use',
                description: 'Simple drag-and-drop interface makes extracting files a breeze. No technical skills required.'
              },
              {
                title: 'Fast Processing',
                description: 'Extract files quickly with our optimized processing engine. No waiting in queues.'
              },
              {
                title: 'Secure & Private',
                description: 'Your files are processed in your browser and never uploaded to any server.'
              },
              {
                title: 'Multiple Formats',
                description: 'Supports all major archive formats including ZIP, RAR, and 7Z files.'
              },
              {
                title: 'No Installation',
                description: 'Works directly in your browser. No need to install any software.'
              },
              {
                title: 'Free Forever',
                description: 'Completely free to use with no hidden fees or limitations.'
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="bg-card p-6 rounded-lg border shadow-sm hover:shadow-md transition-shadow"
                itemScope
                itemType="https://schema.org/SoftwareApplication"
                itemProp="featureList"
              >
                <h3 className="text-lg font-semibold mb-2" itemProp="name">{feature.title}</h3>
                <p className="text-muted-foreground" itemProp="description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to extract your files?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get started now and extract your archive files in just a few clicks.
          </p>
          <Button size="lg" asChild className="gap-2">
            <Link href="/extract">
              Start Extracting
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
