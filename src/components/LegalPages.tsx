import { ArrowLeft } from 'lucide-react';

export type LegalPageType = 'privacy' | 'terms' | 'refund';

interface LegalPageProps {
  type: LegalPageType;
  onBack: () => void;
}

export function LegalPage({ type, onBack }: LegalPageProps) {
  const titles: Record<LegalPageType, string> = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    refund: 'Refund & Cancellation Policy',
  };

  return (
    <div className="bg-paper-dots min-h-screen pt-28 pb-24">
      <div className="mx-auto max-w-4xl px-6">
        <button
          type="button"
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>

        <div className="rounded-3xl border-2 border-slate-900 bg-white p-8 shadow-[8px_8px_0px_0px_#0F172A] sm:p-12">
          <p className="font-mono-tech text-xs font-bold tracking-wider text-amber-700 uppercase">
            Pragminds Technologies LLP &bull; Legal
          </p>
          <h1 className="mt-2 font-editorial text-3xl font-bold text-slate-900 sm:text-4xl">
            {titles[type]}
          </h1>
          <p className="mt-2 font-mono-tech text-xs text-slate-500">
            Effective Date: December 2026 &bull; Last Updated: December 12, 2026
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
            {type === 'privacy' && (
              <>
                <p>
                  This Privacy Policy describes how <strong>Pragminds Technologies LLP</strong>{' '}
                  (&ldquo;Pragminds&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;),
                  operating <strong>pragminds.dev</strong>, <strong>blog.pragminds.dev</strong>, and{' '}
                  <strong>press.pragminds.dev</strong>, collects, uses, and protects your personal
                  information in accordance with applicable Indian laws, including the Digital
                  Personal Data Protection (DPDP) Act.
                </p>
                <h2 className="font-editorial text-xl font-bold text-slate-900">
                  1. Information We Collect
                </h2>
                <p>
                  We collect information you voluntarily provide when submitting inquiry forms,
                  joining waitlist/launch lists, or subscribing to paid publications—such as your
                  name, email address, organization name, and inquiry details. Payment transactions
                  are processed securely via authorized payment gateways (such as Razorpay); we do
                  not store your full card, UPI, or bank credentials on our servers.
                </p>
                <h2 className="font-editorial text-xl font-bold text-slate-900">
                  2. How We Use Information
                </h2>
                <p>
                  We use your information strictly to respond to consulting and IT licensing
                  inquiries, deliver subscribed newsletters and digital publications, issue GST
                  invoices/receipts, and improve site performance using privacy-respecting analytics.
                  We never sell or rent your personal data to third parties.
                </p>
                <h2 className="font-editorial text-xl font-bold text-slate-900">
                  3. Data Security &amp; Contact
                </h2>
                <p>
                  To request access, correction, or deletion of your data, write to{' '}
                  <a href="mailto:contact@pragminds.dev" className="font-semibold text-blue-800 underline">
                    contact@pragminds.dev
                  </a>
                  . Registered Office: Pragminds Technologies LLP, Khargone, Madhya Pradesh – 451001,
                  India.
                </p>
              </>
            )}

            {type === 'terms' && (
              <>
                <p>
                  Welcome to <strong>Pragminds Technologies LLP</strong>. By accessing{' '}
                  <strong>pragminds.dev</strong>, <strong>blog.pragminds.dev</strong>, or{' '}
                  <strong>press.pragminds.dev</strong>, or by engaging our consulting, software,
                  enterprise IT licensing, or publishing services, you agree to these Terms &amp;
                  Conditions.
                </p>
                <h2 className="font-editorial text-xl font-bold text-slate-900">
                  1. Services &amp; Offerings
                </h2>
                <p>
                  Pragminds Technologies LLP provides digital transformation consulting, custom
                  software engineering, risk &amp; compliance solutions, enterprise IT products &amp;
                  OEM software licensing, cooperative modernization platforms, and digital
                  publications/subscriptions via Pragminds Press and The Pragminds Dispatch.
                </p>
                <h2 className="font-editorial text-xl font-bold text-slate-900">
                  2. Intellectual Property
                </h2>
                <p>
                  All articles, monographs, books, architectural frameworks, and software code
                  published on our properties remain the intellectual property of Pragminds
                  Technologies LLP unless explicitly licensed under a separate written agreement.
                  Institutional newsletter seats are licensed strictly for internal use within the
                  subscribing organization.
                </p>
                <h2 className="font-editorial text-xl font-bold text-slate-900">
                  3. Governing Law &amp; Contact
                </h2>
                <p>
                  These terms are governed by the laws of India. For questions, contact{' '}
                  <a href="mailto:contact@pragminds.dev" className="font-semibold text-blue-800 underline">
                    contact@pragminds.dev
                  </a>
                  .
                </p>
              </>
            )}

            {type === 'refund' && (
              <>
                <p>
                  <strong>Pragminds Technologies LLP</strong> strives to ensure complete clarity and
                  fairness across our digital subscriptions, publications, software licenses, and
                  consulting services.
                </p>
                <h2 className="font-editorial text-xl font-bold text-slate-900">
                  1. Newsletter &amp; Digital Subscriptions (The Pragminds Dispatch)
                </h2>
                <p>
                  Subscribers may cancel recurring monthly or annual subscriptions at any time
                  before the next billing cycle by emailing{' '}
                  <a href="mailto:contact@pragminds.dev" className="font-semibold text-blue-800 underline">
                    contact@pragminds.dev
                  </a>{' '}
                  or managing their subscription via Razorpay. Cancellation stops future renewals;
                  access remains active until the end of the current paid period. If a duplicate or
                  erroneous charge occurs, a full refund will be processed within 5–7 business days.
                </p>
                <h2 className="font-editorial text-xl font-bold text-slate-900">
                  2. Digital Books, Toolkits &amp; Downloads
                </h2>
                <p>
                  Due to the nature of digital content, delivered e-books and downloadable toolkits
                  are generally non-refundable once accessed, except in cases of duplicate payment or
                  defective files that cannot be resolved.
                </p>
                <h2 className="font-editorial text-xl font-bold text-slate-900">
                  3. Consulting &amp; Enterprise IT Licensing
                </h2>
                <p>
                  Refunds and cancellations for custom software projects, advisory retainers, and
                  third-party OEM software licenses are governed by the specific Statement of Work
                  (SOW) or OEM licensing terms executed with the client.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
