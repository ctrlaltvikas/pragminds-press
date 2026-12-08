import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Bell, BookOpen } from 'lucide-react';
import { FLAGSHIP_BOOKS, IMPRINTS, type BookItem, type ImprintName } from '../data/catalog';
import { Tilt3D } from './Tilt3D';

interface BookCatalogProps {
  onPreview: (book: BookItem) => void;
  onNotify: (bookTitle: string) => void;
}

export function BookCatalog({ onPreview, onNotify }: BookCatalogProps) {
  const [activeImprint, setActiveImprint] = useState<ImprintName>('All');

  const books =
    activeImprint === 'All'
      ? FLAGSHIP_BOOKS
      : FLAGSHIP_BOOKS.filter((b) => b.imprint === activeImprint);

  return (
    <section id="catalog" className="relative bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
              Flagship Catalog &bull; 2026
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-slate-900 sm:text-4xl">
              Two Imprints. Ten Flagship Monographs.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              All titles are in final editorial production. Preview chapter outlines now and
              reserve your launch notification.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {IMPRINTS.map((imprint) => {
              const active = activeImprint === imprint;
              return (
                <button
                  key={imprint}
                  type="button"
                  onClick={() => setActiveImprint(imprint)}
                  className={`rounded-full border-2 px-4 py-2 text-xs font-bold transition-all ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white shadow-[3px_3px_0px_0px_#D97706]'
                      : 'border-slate-300 bg-[#FAF9F5] text-slate-700 hover:border-slate-900'
                  }`}
                >
                  {imprint}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {books.map((book, idx) => (
            <Tilt3D key={book.id} intensity={6}>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border-2 border-slate-900 bg-[#FAF9F5] shadow-[5px_5px_0px_0px_#0F172A] transition-shadow hover:shadow-[8px_10px_0px_0px_#0F172A]"
              >
                {/* Book Spine Accent */}
                <div className={`h-2.5 w-full border-b-2 border-slate-900 ${book.spineColor}`} />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-bold text-slate-500">
                        {book.code}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase ${book.badgeColor}`}
                      >
                        {book.status}
                      </span>
                    </div>

                    <p className="mt-3 font-mono-tech text-[11px] font-semibold text-blue-800">
                      {book.imprint}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-xl font-bold text-slate-900">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">{book.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{book.summary}</p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-slate-200 pt-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                      <span>{book.formats}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onPreview(book)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-slate-900 bg-white px-3 py-2.5 text-xs font-bold text-slate-900 transition-colors hover:bg-slate-100"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Preview</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onNotify(book.title)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-slate-900 bg-amber-400 px-3 py-2.5 text-xs font-bold text-slate-900 transition-transform hover:-translate-y-0.5"
                      >
                        <Bell className="h-3.5 w-3.5" />
                        <span>Notify Me</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Tilt3D>
          ))}
        </div>
      </div>
    </section>
  );
}
