'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileArchive, ChevronDown, FileImage, FileArchive as FileArchiveIcon, FileText, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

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
              RedPencilBox
            </span>
          </Link>
        </motion.div>

        <nav className="hidden md:flex items-center space-x-8">
          {[
            { name: 'Home', href: '/' },
            { 
              name: 'Tools',
              items: [
                { 
                  name: 'Image Tools', 
                  icon: <FileImage className="h-4 w-4 mr-2" />,
                  items: [
                    { name: 'Image Converter', href: '/tools/image-converter' },
                    { name: 'Image Compressor', href: '/tools/image-compressor' },
                    { name: 'Resize Image', href: '/tools/resize-image' },
                  ]
                },
                { 
                  name: 'File Tools', 
                  icon: <FileArchiveIcon className="h-4 w-4 mr-2" />,
                  items: [
                    { name: 'Archive Extractor', href: '/extract', highlight: true },
                    { name: 'File Converter', href: '/tools/file-converter' },
                    { name: 'File Splitter', href: '/tools/file-splitter' },
                  ]
                },
                { 
                  name: 'PDF Tools', 
                  icon: <FileText className="h-4 w-4 mr-2" />,
                  items: [
                    { name: 'PDF to Word', href: '/tools/pdf-to-word' },
                    { name: 'PDF to JPG', href: '/tools/pdf-to-jpg' },
                    { name: 'Merge PDF', href: '/tools/merge-pdf' },
                  ]
                },
                { 
                  name: 'Word Tools', 
                  icon: <BookOpen className="h-4 w-4 mr-2" />,
                  items: [
                    { name: 'Wordle Solver', href: '/tools/wordle-solver' },
                    { name: 'Anagram Solver', href: '/tools/anagram-solver' },
                    { name: 'Word Finder', href: '/tools/word-finder' },
                    { name: 'Crossword Helper', href: '/tools/crossword-helper' },
                  ]
                },
              ]
            },
            { name: 'Features', href: '/features' },
            { name: 'How it works', href: '/how-it-works' },
            { name: 'About', href: '/about' },
          ].map((item, index) => {
            if (item.items) {
              return (
                <DropdownMenu.Root key={item.name}>
                  <DropdownMenu.Trigger asChild>
                    <Button
                      variant="ghost"
                      className="text-sm font-medium text-muted-foreground hover:text-foreground flex items-center gap-1"
                    >
                      {item.name}
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Portal>
                    <DropdownMenu.Content className="min-w-[220px] bg-white rounded-md p-2 shadow-lg border border-border z-50" align="start">
                      {item.items.map((category) => (
                        <DropdownMenu.Sub key={category.name}>
                          <DropdownMenu.SubTrigger className="group text-sm leading-none rounded-sm flex items-center h-8 px-2 py-1.5 relative select-none outline-none data-[highlighted]:bg-accent data-[state=open]:bg-accent data-[highlighted]:text-accent-foreground">
                            {category.icon}
                            <span>{category.name}</span>
                            <div className="ml-auto pl-5">
                              <ChevronDown className="h-4 w-4" />
                            </div>
                          </DropdownMenu.SubTrigger>
                          <DropdownMenu.Portal>
                            <DropdownMenu.SubContent className="min-w-[220px] bg-white rounded-md p-2 shadow-lg border border-border z-50" sideOffset={2} alignOffset={-5}>
                              {category.items.map((tool) => (
                                <DropdownMenu.Item 
                                  key={tool.name}
                                  asChild
                                  className="text-sm leading-none rounded-sm flex items-center h-8 px-2 py-1.5 relative select-none outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground cursor-pointer"
                                >
                                  <Link href={tool.href}>
                                    {tool.name}
                                    {tool.highlight && (
                                      <span className="ml-auto text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                                        New
                                      </span>
                                    )}
                                  </Link>
                                </DropdownMenu.Item>
                              ))}
                            </DropdownMenu.SubContent>
                          </DropdownMenu.Portal>
                        </DropdownMenu.Sub>
                      ))}
                    </DropdownMenu.Content>
                  </DropdownMenu.Portal>
                </DropdownMenu.Root>
              );
            }
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 1) }}
              >
                <Link
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                </Link>
              </motion.div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
