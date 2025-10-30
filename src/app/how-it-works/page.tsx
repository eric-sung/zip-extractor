import { Upload, FileArchive, Search, Download, Zap, Lock, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function HowItWorksPage() {
  const steps = [
    {
      icon: <Upload className="h-6 w-6" />,
      title: '1. Upload Your File',
      description: 'Simply drag and drop your ZIP file or click to browse your device. Our service supports various archive formats.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: <FileArchive className="h-6 w-6" />,
      title: '2. Automatic Processing',
      description: 'Our system will automatically detect and extract the contents of your archive. All processing happens securely in your browser.',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: '3. Preview & Select',
      description: 'Browse through the extracted files, preview images and text files, and select the ones you want to download.',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: <Download className="h-6 w-6" />,
      title: '4. Download Files',
      description: 'Download individual files or the entire extracted content with a single click. Your files are ready to use!',
      color: 'bg-amber-100 text-amber-600'
    }
  ];

  const features = [
    {
      icon: <Zap className="h-5 w-5 text-primary" />,
      title: 'Lightning Fast',
      description: 'Extract files in seconds with our optimized processing engine.'
    },
    {
      icon: <Lock className="h-5 w-5 text-primary" />,
      title: 'Secure & Private',
      description: 'Your files never leave your browser. No server uploads, no data storage.'
    },
    {
      icon: <HelpCircle className="h-5 w-5 text-primary" />,
      title: 'No Technical Skills Needed',
      description: 'Simple, intuitive interface that anyone can use without any technical knowledge.'
    }
  ];

  return (
    <div className="container py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold mb-4">How It Works</h1>
        <p className="text-xl text-muted-foreground">
          Extract files from ZIP archives in just a few simple steps. No installation or registration required.
        </p>
      </div>

      {/* Steps */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {steps.map((step, index) => (
          <div key={index} className="bg-card p-6 rounded-lg border h-full">
            <div className={`${step.color} w-12 h-12 rounded-full flex items-center justify-center mb-4`}>
              {step.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p className="text-muted-foreground">{step.description}</p>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="max-w-4xl mx-auto mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Red Pencil Box</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              question: 'Is my data secure?',
              answer: 'Yes! All file processing happens directly in your browser. We never upload your files to any server.'
            },
            {
              question: 'What file formats do you support?',
              answer: 'We support various archive formats including ZIP, RAR, and 7z. We also support common image, document, and media formats for preview.'
            },
            {
              question: 'Is there a file size limit?',
              answer: 'Yes, the maximum file size is 100MB. This limit ensures smooth performance for all users.'
            },
            {
              question: 'Do I need to create an account?',
              answer: 'No, our service is completely free to use without any registration required.'
            }
          ].map((item, index) => (
            <div key={index} className="border-b pb-4">
              <h3 className="font-medium mb-1">{item.question}</h3>
              <p className="text-muted-foreground">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-20 text-center">
        <h2 className="text-2xl font-semibold mb-4">Ready to Extract Your Files?</h2>
        <p className="text-muted-foreground mb-6">Try our ZIP extractor now. It's fast, secure, and free!</p>
        <Link 
          href="/extract" 
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
        >
          Extract Files Now
        </Link>
      </div>
    </div>
  );
}
