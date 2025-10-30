import { FileText } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="container py-12 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <FileText className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
        <p className="text-muted-foreground">Effective date: October 28, 2025</p>
      </div>

      <div className="prose prose-slate max-w-none">
        <section className="mb-8">
          <p className="mb-6">
            Welcome to Red Pencil Box. By accessing or using our service, you agree to be bound by these Terms of Service. Please read them carefully before using our service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Use of Service</h2>
          <p className="mb-4">
            Our service allows you to extract files from ZIP archives directly in your browser. You may use our service for personal and commercial purposes, provided that you comply with these terms and all applicable laws and regulations.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. User Responsibilities</h2>
          <p className="mb-4">
            You agree not to use our service to:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Upload or extract files that contain viruses, malware, or any other harmful code</li>
            <li>Violate any intellectual property rights or other proprietary rights</li>
            <li>Engage in any illegal activities or promote illegal content</li>
            <li>Attempt to disrupt or interfere with the service or its security features</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Intellectual Property</h2>
          <p className="mb-4">
            The service and its original content, features, and functionality are owned by Red Pencil Box and are protected by international copyright, trademark, and other intellectual property laws.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. Limitation of Liability</h2>
          <p className="mb-4">
            In no event shall Red Pencil Box be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, or other intangible losses, resulting from:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Your access to or use of or inability to access or use the service</li>
            <li>Any conduct or content of any third party on the service</li>
            <li>Any content obtained from the service</li>
            <li>Unauthorized access, use, or alteration of your transmissions or content</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. Changes to Terms</h2>
          <p className="mb-4">
            We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">6. Contact Us</h2>
          <p className="mb-4">
            If you have any questions about these Terms, please contact us at legal@zipextractor.com.
          </p>
        </section>
      </div>
    </div>
  );
}
