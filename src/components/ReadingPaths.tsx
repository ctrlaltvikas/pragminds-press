import { useState } from 'react';
import { Compass, FileCheck2, ArrowRight } from 'lucide-react';
import {
  FLAGSHIP_BOOKS,
  READING_PATHS,
  VAULT_ARTIFACTS,
  type BookItem,
} from '../data/catalog';

interface ReadingPathsProps {
  onPreview: (book: BookItem) => void;
}

export function ReadingPaths({ onPreview }: ReadingPathsProps) {
  const [selectedRole, setSelectedRole] = useState(0);
  const currentPath = READING_PATHS[selectedRole];
  const pathBooks = currentPath.bookIds
    .map((id) => FLAGSHIP_BOOKS.find((b) => b.id === id))
    .filter((b): b is BookItem => Boolean(b));

  return (
    <>
      {/* Curated Reading Paths */}
      <section
        id="paths"
        className="bg-paper-dots relative border-t-2 border-slate-900 py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
              Curated Curriculum
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-slate-900 sm:text-4xl">
              Role-Based Reading Paths
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Choose your role to see the exact 3-book sequence designed for your responsibilities.
            </p>
          </div>

          <div className="mb-8 flex flex-wrap gap-3">
            {READING_PATHS.map((path, idx) => (
              <button
                key={path.role}
                type="button"
                onClick={() => setSelectedRole(idx)}
                className={`inline-flex items-center gap-2 rounded-full border-2 px-5 py-2.5 text-sm font-bold transition-all ${
                  selectedRole === idx
                    ? 'border-slate-900 bg-slate-900 text-white shadow-[3px_3px_0px_0px_#D97706]'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-slate-900'
                }`}
              >
                <Compass className="h-4 w-4 text-amber-500" />
                <span>{path.role}</span>
              </button>
            ))}
          </div>

          <div className="rounded-3xl border-2 border-slate-900 bg-white p-7 shadow-[8px_8px_0px_0px_#0F172A] sm:p-10">
            <p className="text-base font-medium text-slate-700">{currentPath.tagline}</p>

            <div className="mt-7 grid gap-6 md:grid-cols-3">
              {pathBooks.map((book, step) => (
                <div
                  key={book.id}
                  onClick={() => onPreview(book)}
                  className="group cursor-pointer rounded-2xl border-2 border-slate-900 bg-[#FAF9F5] p-6 transition-transform hover:-translate-y-1"
                >
                  <span className="font-mono-tech text-xs font-bold text-amber-700">
                    STEP 0{step + 1} &bull; {book.code}
                  </span>
                  <h3 className="mt-2 font-editorial text-lg font-bold text-slate-900 group-hover:text-blue-800">
                    {book.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{book.subtitle}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-800">
                    Preview Chapters <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Companion Reader Vault */}
      <section id="vault" className="border-t-2 border-slate-900 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-blue-800 uppercase">
              Included With Every Flagship Edition
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-slate-900 sm:text-4xl">
              The Pragminds Reader Vault
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Practical checklists, audit matrices, and architecture templates—not fluff—bundled
              for launch subscribers.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {VAULT_ARTIFACTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border-2 border-slate-900 bg-[#FAF9F5] p-6 shadow-[4px_4px_0px_0px_#0F172A]"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900 bg-amber-100 text-amber-800">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1 font-mono-tech text-[11px] font-semibold text-blue-800">
                    Paired with: {item.pairedWith}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-slate-200 pt-3 font-mono-tech text-[11px] font-medium text-slate-500">
                  {item.format}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
