import { FileArchive, Lock, Zap, FileSearch, CheckCircle2, Shield, Clock, FileText, Code, ImageIcon, FileArchiveIcon, FileCode2, FileJson, FileVideo, FileAudio } from 'lucide-react';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <FileArchive className="h-8 w-8 text-primary" />,
    title: 'Multiple Archive Formats',
    description: 'Supports ZIP, RAR, 7z and more. Extract any archive format with ease.'
  },
  {
    icon: <Lock className="h-8 w-8 text-primary" />,
    title: 'Secure & Private',
    description: 'All processing happens in your browser. Your files never leave your device.'
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Lightning Fast',
    description: 'Optimized engine handles large files quickly without compromising performance.'
  },
  {
    icon: <FileSearch className="h-8 w-8 text-primary" />,
    title: 'File Preview',
    description: 'Preview images, text, and code files directly in your browser before downloading.'
  },
  {
    icon: <Shield className="h-8 w-8 text-primary" />,
    title: 'Virus Protection',
    description: 'Built-in security checks to help protect against potentially harmful files.'
  },
  {
    icon: <Clock className="h-8 w-8 text-primary" />,
    title: 'No Time Limits',
    description: 'Use our service as much as you want, whenever you need it. No restrictions.'
  },
];

const fileTypes = [
  { name: 'Images', icon: <ImageIcon className="h-5 w-5" />, extensions: 'JPG, PNG, GIF, WEBP, SVG, ICO' },
  { name: 'Documents', icon: <FileText className="h-5 w-5" />, extensions: 'PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX' },
  { name: 'Archives', icon: <FileArchiveIcon className="h-5 w-5" />, extensions: 'ZIP, RAR, 7Z, TAR, GZ' },
  { name: 'Code', icon: <Code className="h-5 w-5" />, extensions: 'JS, TS, JSX, TSX, HTML, CSS, JSON, XML' },
  { name: 'Media', icon: <FileVideo className="h-5 w-5" />, extensions: 'MP4, MP3, WAV, AVI, MOV, MKV' },
  { name: 'Data', icon: <FileJson className="h-5 w-5" />, extensions: 'CSV, JSON, XML, SQL, DB' },
];

export default function FeaturesPage() {

  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4">
          <Zap className="h-4 w-4 mr-2" />
          Powerful File Extraction
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Everything You Need for Easy File Management</h1>
        <p className="text-xl text-muted-foreground">
          Extract, preview, and manage your archives with our powerful yet simple-to-use tools. 
          No installation required, completely free, and works right in your browser.
        </p>
      </div>

      {/* Features Grid */}
      <div className="space-y-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="group relative p-6 rounded-xl border hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Supported File Types */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-3">Supported File Types</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our extractor works with a wide range of file formats and archive types.
          </p>
        </div>
        
        <Tabs defaultValue="all" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 mb-8">
            <TabsTrigger value="all">All Formats</TabsTrigger>
            <TabsTrigger value="images">Images</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="archives">Archives</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="media">Media</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {fileTypes.map((type, index) => (
                <div key={index} className="p-4 border rounded-lg text-center">
                  <div className="w-10 h-10 mx-auto mb-2 flex items-center justify-center text-primary">
                    {type.icon}
                  </div>
                  <h4 className="font-medium">{type.name}</h4>
                  <p className="text-sm text-muted-foreground">{type.extensions}</p>
                </div>
              ))}
            </div>
          </TabsContent>
          
          {fileTypes.map((type, index) => (
            <TabsContent key={index} value={type.name.toLowerCase()}>
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      {type.icon}
                    </div>
                    <div>
                      <CardTitle>{type.name} Files</CardTitle>
                      <CardDescription>Supported formats: {type.extensions}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Our extractor fully supports {type.name.toLowerCase()} files. You can preview and extract {type.name.toLowerCase()} files directly in your browser.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Extract Your Files?</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
          Join thousands of users who trust our service for their file extraction needs. 
          No registration required, no hidden fees.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/" 
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Extract Files Now
          </Link>
          <Link 
            href="/how-it-works" 
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            How It Works →
          </Link>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {[
            {
              question: 'Is there a file size limit?',
              answer: 'Yes, the maximum file size is 100MB for optimal performance. For larger files, we recommend using desktop software.'
            },
            {
              question: 'Can I extract password-protected archives?',
              answer: 'Currently, we support extracting password-protected ZIP files. Support for other formats is coming soon.'
            },
            {
              question: 'Do you store my files?',
              answer: 'No, all file processing happens in your browser. We never upload your files to any server.'
            },
            {
              question: 'Is there a limit to how many files I can extract?',
              answer: 'No, you can extract as many files as you want. There are no usage limits.'
            }
          ].map((item, index) => (
            <div key={index} className="border-b pb-4">
              <h3 className="font-medium mb-1">{item.question}</h3>
              <p className="text-muted-foreground">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
