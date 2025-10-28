import { ShieldCheck } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="container py-12 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <ShieldCheck className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: October 28, 2025</p>
      </div>

      <div className="prose prose-slate max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
          <p className="mb-4">
            Our service is designed to process your files directly in your browser. We do not store, collect, or transfer your files to our servers. The only information we may collect includes:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Basic usage statistics (e.g., number of files processed)</li>
            <li>Anonymous analytics to improve our service</li>
            <li>Information you provide when contacting support</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
          <p className="mb-4">
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Provide and maintain our service</li>
            <li>Improve and optimize our service</li>
            <li>Respond to your inquiries and provide support</li>
            <li>Send you important service-related notices</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Data Security</h2>
          <p className="mb-4">
            We take the security of your information seriously. All file processing happens locally in your browser, meaning your files never leave your device unless you choose to download or share them.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. Third-Party Services</h2>
          <p className="mb-4">
            We may use third-party services to help us operate our website and analyze how users use our service. These third parties have access to your information only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. Changes to This Policy</h2>
          <p className="mb-4">
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">6. Contact Us</h2>
          <p className="mb-4">
            If you have any questions about this Privacy Policy, please contact us at privacy@zipextractor.com.
          </p>
        </section>
      </div>
    </div>
  );
}
