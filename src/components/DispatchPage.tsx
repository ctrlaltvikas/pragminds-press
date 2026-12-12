import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Building2,
  FileText,
  Sparkles,
} from 'lucide-react';

interface DispatchPageProps {
  onBackToPress: () => void;
}

export function DispatchPage({ onBackToPress }: DispatchPageProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  const individualUrl =
    (import.meta.env.VITE_RAZORPAY_INDIVIDUAL_URL as string | undefined) ||
    'mailto:contact@pragminds.dev?subject=Subscribe%20to%20The%20Pragminds%20Dispatch%20(Individual)';
  const institutionalUrl =
    (import.meta.env.VITE_RAZORPAY_INSTITUTIONAL_URL as string | undefined) ||
    'mailto:contact@pragminds.dev?subject=Subscribe%20to%20The%20Pragminds%20Dispatch%20(Institutional%20Desk)';

  return (
    <div className="bg-paper-dots min-h-screen pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <button
          type="button"
          onClick={onBackToPress}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Pragminds Press</span>
        </button>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/20 bg-white px-4 py-1.5 font-mono-tech text-xs font-semibold text-amber-800 shadow-sm">
            <Mail className="h-3.5 w-3.5 text-amber-600" />
            <span>Paid-Only Executive Briefing &bull; Direct to Inbox</span>
          </div>

          <h1 className="mt-4 font-editorial text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
            The Pragminds Dispatch
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Every <span className="font-semibold text-slate-900">Monday at 7:30 AM IST</span>, we
            deliver one high-signal briefing directly to your inbox—decoding RBI, NABARD, Ministry
            of Cooperation, DPDP Act, and enterprise IT licensing shifts.{' '}
            <span className="font-semibold text-slate-900">No webapp login. Zero noise.</span>
          </p>
        </motion.div>

        {/* Pricing Section */}
        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex rounded-full border-2 border-slate-900 bg-white p-1">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  billing === 'monthly'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  billing === 'annual'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Annual (2 Months Free)
              </button>
            </div>

            <p className="font-mono-tech text-xs font-medium text-amber-800">
              Founding Cohort Pricing &bull; Rates revise upward from FY 2027–28
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {/* Individual Plan */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-slate-900 bg-white p-8 shadow-[6px_6px_0px_0px_#0F172A]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-bold text-blue-800 uppercase">
                    Individual Executive
                  </span>
                  <ShieldCheck className="h-5 w-5 text-blue-700" />
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-editorial text-4xl font-bold text-slate-900">
                    {billing === 'monthly' ? '₹999' : '₹9,999'}
                  </span>
                  <span className="text-sm text-slate-500">
                    {billing === 'monthly' ? '/ month' : '/ year'}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  For bank officers, CXOs, policy makers, and senior IT leaders.
                </p>

                <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Weekly Monday 7:30 AM IST inbox briefing</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>1 Monthly Deep-Dive PDF Monograph attached</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>GST Invoice (eligible for L&amp;D reimbursement)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Founding rate locked ahead of FY 2027–28 revision</span>
                  </li>
                </ul>
              </div>

              <a
                href={individualUrl}
                target={individualUrl.startsWith('http') ? '_blank' : undefined}
                rel={individualUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-900 bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-[4px_4px_0px_0px_#D97706] transition-transform hover:-translate-y-0.5 hover:bg-slate-800"
              >
                <span>Subscribe via Razorpay</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Institutional Desk Plan */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-slate-900 bg-amber-50/70 p-8 shadow-[6px_6px_0px_0px_#0F172A]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-bold text-amber-800 uppercase">
                    Institutional / Board Desk
                  </span>
                  <Building2 className="h-5 w-5 text-amber-700" />
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-editorial text-4xl font-bold text-slate-900">
                    {billing === 'monthly' ? '₹4,999' : '₹49,999'}
                  </span>
                  <span className="text-sm text-slate-500">
                    {billing === 'monthly' ? '/ month' : '/ year'}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  For Bank Boards, NBFC Risk Teams, Cooperative Federations &amp; IT Departments.
                </p>

                <ul className="mt-6 space-y-3 border-t border-amber-200 pt-5 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Up to 10 executive &amp; officer inboxes included</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Everything in Individual + internal forwarding rights</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Priority topic requests for policy &amp; IT deep dives</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Corporate GST billing &amp; founding rate lock</span>
                  </li>
                </ul>
              </div>

              <a
                href={institutionalUrl}
                target={institutionalUrl.startsWith('http') ? '_blank' : undefined}
                rel={institutionalUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-900 bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-900 shadow-[4px_4px_0px_0px_#0F172A] transition-transform hover:-translate-y-0.5"
              >
                <span>Subscribe Institutional Desk</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Sample Issue #00 */}
        <div className="mt-16 rounded-3xl border-2 border-slate-900 bg-white p-8 shadow-[8px_8px_0px_0px_#0F172A] sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900 bg-blue-50 text-blue-800">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono-tech text-xs font-bold text-amber-700 uppercase">
                  SAMPLE ISSUE #00 &bull; PREVIEW
                </p>
                <h2 className="font-editorial text-2xl font-bold text-slate-900">
                  RBI AI Governance, PACS CORE-MIS &amp; Avoiding OEM True-Up Shock
                </h2>
              </div>
            </div>
            <span className="rounded-full border border-slate-300 bg-[#FAF9F5] px-3 py-1 font-mono-tech text-xs text-slate-600">
              5-Min Inbox Read
            </span>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#FAF9F5] p-6">
              <p className="font-mono-tech text-xs font-bold text-blue-800 uppercase">
                01. Regulatory &amp; Policy Radar
              </p>
              <h3 className="mt-2 font-editorial text-lg font-bold text-slate-900">
                Explainability Is Now a Board-Level Audit Requirement
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Across Indian banks and NBFCs, credit and forensic screening models can no longer
                operate as opaque black boxes. Every automated flag must implement{' '}
                <strong className="text-slate-900">SEAL</strong> (Source–Evidence–Audit–Linkage)
                so statutory auditors can verify primary documents in one click.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAF9F5] p-6">
              <p className="font-mono-tech text-xs font-bold text-amber-800 uppercase">
                02. IT, Licensing &amp; Infra Watch
              </p>
              <h3 className="mt-2 font-editorial text-lg font-bold text-slate-900">
                Audit Your Virtualization Core Counts Before Q4 Renewals
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Expanding VM clusters without checking underlying Oracle or SQL Server core
                licensing rules is the #1 trigger of unbudgeted{' '}
                <strong className="text-slate-900">True-Up Shock</strong>. Pin database workloads to
                dedicated host pools before your next OEM renewal window.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FAF9F5] p-6">
              <p className="font-mono-tech text-xs font-bold text-emerald-700 uppercase">
                03. Cooperative Field Note
              </p>
              <h3 className="mt-2 font-editorial text-lg font-bold text-slate-900">
                Why Cooperative Banks Should Mirror MIS Before Upgrading CBS
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Waiting 24 months for a Core Banking replacement delays board visibility. Standing
                up a read-only <strong className="text-slate-900">CORE-MIS</strong> mirror first
                automates NABARD returns immediately and cleans KYC records ahead of migration.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-slate-900 bg-amber-50 p-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700" />
                <p className="font-mono-tech text-xs font-bold text-amber-800 uppercase">
                  04. Monday Morning Review Questions
                </p>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-800">
                <li>1. Which of our AI/analytics outputs lack primary source citations?</li>
                <li>2. Are our Oracle/Red Hat/Microsoft licenses mapped to actual cluster cores?</li>
                <li>3. How many hours did branch teams spend on manual MIS reconciliation last week?</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
