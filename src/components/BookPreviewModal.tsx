import { AnimatePresence, motion } from 'framer-motion';
import { X, BookOpen, Bell } from 'lucide-react';
import type { BookItem } from '../data/catalog';

interface BookPreviewModalProps {
  book: BookItem | null;
  onClose: () => void;
  onNotify: (bookTitle: string) => void;
}

export function BookPreviewModal({ book, onClose, onNotify }: BookPreviewModalProps) {
  return (
    <AnimatePresence>
      {book && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-slate-900 bg-[#FAF9F5] p-6 shadow-[10px_10px_0px_0px_#0F172A] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-slate-900 bg-amber-400 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-slate-900">
                    {book.code} &bull; {book.status}
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-blue-800">
                    {book.imprint}
                  </span>
                </div>
                <h3 className="mt-2 font-editorial text-2xl font-bold text-slate-900">
                  {book.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{book.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:border-slate-900 hover:text-slate-900"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-6">
              <div>
                <p className="font-mono-tech text-xs font-bold text-slate-500 uppercase">
                  Thesis &amp; Scope
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{book.summary}</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="mb-3 flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-blue-800" />
                  <p className="font-mono-tech text-xs font-bold text-slate-800 uppercase">
                    Table of Contents (Preview)
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-slate-700">
                  {book.toc.map((chapter) => (
                    <li key={chapter} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>{chapter}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border-l-4 border-amber-500 bg-white p-5">
                <p className="font-mono-tech text-[11px] font-bold text-amber-800 uppercase">
                  Sample Excerpt
                </p>
                <div className="mt-2 space-y-3 text-sm leading-relaxed italic text-slate-700">
                  {book.sampleExcerpt.map((p, idx) => (
                    <p key={idx}>&ldquo;{p}&rdquo;</p>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                <div className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">For:</span> {book.audience}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNotify(book.title);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-amber-400 px-6 py-2.5 text-sm font-bold text-slate-900 shadow-[3px_3px_0px_0px_#0F172A] hover:-translate-y-0.5"
                >
                  <Bell className="h-4 w-4" />
                  <span>Notify Me on Launch</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
