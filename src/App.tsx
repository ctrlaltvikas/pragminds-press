import { useState } from 'react';
import { PageLoader } from './components/PageLoader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BookCatalog } from './components/BookCatalog';
import { ReadingPaths } from './components/ReadingPaths';
import { NotifySection } from './components/NotifySection';
import { BookPreviewModal } from './components/BookPreviewModal';
import { Footer } from './components/Footer';
import type { BookItem } from './data/catalog';
import { scrollToSection } from './utils/smoothScroll';

export default function App() {
  const [previewBook, setPreviewBook] = useState<BookItem | null>(null);
  const [selectedBookForNotify, setSelectedBookForNotify] = useState<string>('');

  const handleNotify = (bookTitle: string) => {
    setSelectedBookForNotify(bookTitle);
    scrollToSection('#notify');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900">
      <PageLoader />
      <Navbar />
      <main>
        <Hero />
        <BookCatalog onPreview={setPreviewBook} onNotify={handleNotify} />
        <ReadingPaths onPreview={setPreviewBook} />
        <NotifySection selectedBook={selectedBookForNotify} />
      </main>
      <Footer />
      <BookPreviewModal
        book={previewBook}
        onClose={() => setPreviewBook(null)}
        onNotify={handleNotify}
      />
    </div>
  );
}
