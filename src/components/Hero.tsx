import { motion } from 'framer-motion';
import { ArrowRight, Mail, CheckCircle2, Sparkles } from 'lucide-react';
import { scrollToSection } from '../utils/smoothScroll';

interface HeroProps {
  onOpenDispatch: () => void;
}

export function Hero({ onOpenDispatch }: HeroProps) {
  return (
    <section className="bg-paper-dots relative border-b-2 border-slate-900 pt-32 pb-20 lg:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-amber-400 px-4 py-1.5 text-xs font-bold text-slate-900 shadow-[2px_2px_0px_0px_#0F172A]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>NOW LIVE &bull; The Pragminds Dispatch (Weekly Paid Briefing)</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-editorial text-4xl leading-[1.1] font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
          >
            Knowledge Engineered for{' '}
            <span className="text-blue-800">Builders, Bankers</span>{' '}
            <span className="italic">&amp; Institutional Leaders.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600"
          >
            Field-tested books and technical monographs distilled from real-world{' '}
            <span className="font-semibold text-slate-900">BFSI, Cooperative, and AI Systems</span>{' '}
            engagements. Preview sample chapters now and join the launch list for early access.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onOpenDispatch}
              className="group inline-flex items-center gap-2.5 rounded-full border-2 border-slate-900 bg-slate-900 px-7 py-4 text-sm font-bold text-white shadow-[5px_5px_0px_0px_#D97706] transition-transform hover:-translate-y-0.5 hover:bg-slate-800"
            >
              <Mail className="h-4 w-4 text-amber-400" />
              <span>Subscribe to Dispatch (₹999/mo)</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href="#catalog"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#catalog');
              }}
              className="inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-white px-6 py-4 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-50"
            >
              <span>Explore Upcoming Books</span>
            </a>
          </motion.div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-700" />
              <span>10 Flagship Titles in Production</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-600" />
              <span>Amazon KDP + Direct Editions</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Interactive Chapter Previews</span>
            </div>
          </div>
        </div>

        {/* Right Editorial Press Sketch Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl border-2 border-slate-900 bg-white p-7 shadow-[10px_10px_0px_0px_#0F172A]">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <span className="font-mono-tech text-[11px] font-bold text-slate-500 uppercase">
                IMPRINT SERIES 2026
              </span>
              <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-amber-800">
                COMING SOON
              </span>
            </div>

            <svg viewBox="0 0 380 220" fill="none" className="w-full h-auto">
              {/* Two stylized flagship book spines / covers */}
              <rect x="28" y="24" width="144" height="176" rx="10" fill="#FFFBEB" stroke="#0F172A" strokeWidth="2.2" />
              <rect x="28" y="24" width="16" height="176" rx="4" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
              <text x="58" y="58" fill="#92400E" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                IMPRINT 01
              </text>
              <text x="58" y="84" fill="#0F172A" fontSize="13.5" fontWeight="700" fontFamily="Montserrat, sans-serif">
                BFSI &amp;
              </text>
              <text x="58" y="102" fill="#0F172A" fontSize="13.5" fontWeight="700" fontFamily="Montserrat, sans-serif">
                Institutional
              </text>
              <text x="58" y="120" fill="#0F172A" fontSize="13.5" fontWeight="700" fontFamily="Montserrat, sans-serif">
                Leadership
              </text>
              <path d="M58 144 H150 M58 156 H132" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
              <text x="58" y="182" fill="#475569" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                5 FLAGSHIP TITLES
              </text>

              <rect x="206" y="24" width="144" height="176" rx="10" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.2" />
              <rect x="206" y="24" width="16" height="176" rx="4" fill="#1D4ED8" stroke="#0F172A" strokeWidth="2" />
              <text x="236" y="58" fill="#1E40AF" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                IMPRINT 02
              </text>
              <text x="236" y="84" fill="#0F172A" fontSize="13.5" fontWeight="700" fontFamily="Montserrat, sans-serif">
                Systems &amp;
              </text>
              <text x="236" y="102" fill="#0F172A" fontSize="13.5" fontWeight="700" fontFamily="Montserrat, sans-serif">
                AI
              </text>
              <text x="236" y="120" fill="#0F172A" fontSize="13.5" fontWeight="700" fontFamily="Montserrat, sans-serif">
                Engineering
              </text>
              <path d="M236 144 H328 M236 156 H310" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
              <text x="236" y="182" fill="#475569" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                5 FLAGSHIP TITLES
              </text>
            </svg>

            <p className="mt-3 border-t border-slate-200 pt-3 font-mono-tech text-[11px] text-slate-500">
              Click any book below to preview chapters or join its launch waitlist.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
