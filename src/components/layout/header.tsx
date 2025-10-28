'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileArchive } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Link href="/" className="flex items-center space-x-2">
            <FileArchive className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Zip Extractor
            </span>
          </Link>
        </motion.div>

        <nav className="hidden md:flex items-center space-x-8">
          {[
            { name: 'Home', href: '/' },
            { name: 'Extract', href: '/extract', highlight: true },
            { name: 'Features', href: '/features' },
            { name: 'How it works', href: '/how-it-works' },
            { name: 'About', href: '/about' },
          ].map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (index + 1) }}
            >
              <Link
                href={item.href}
                className={`text-sm font-medium transition-colors relative group ${
                  item.highlight 
                    ? 'text-primary bg-primary/10 px-3 py-1.5 rounded-md hover:bg-primary/20' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.name}
                {!item.highlight && (
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                )}
              </Link>
            </motion.div>
          ))}
        </nav>
      </div>
    </header>
  );
}
