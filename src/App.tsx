import { useEffect, useState } from 'react';
import { PageLoader } from './components/PageLoader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BookCatalog } from './components/BookCatalog';
import { ReadingPaths } from './components/ReadingPaths';
import { NotifySection } from './components/NotifySection';
import { BookPreviewModal } from './components/BookPreviewModal';
import { DispatchPage } from './components/DispatchPage';
import { LegalPage, type LegalPageType } from './components/LegalPages';
import { Footer } from './components/Footer';
import type { BookItem } from './data/catalog';
import { scrollToSection } from './utils/smoothScroll';

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [previewBook, setPreviewBook] = useState<BookItem | null>(null);
  const [selectedBookForNotify, setSelectedBookForNotify] = useState<string>('');

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: string) => {
    window.history.pushState({}, '', to);
    setPathname(to);
    window.scrollTo(0, 0);
  };

  const handleNotify = (bookTitle: string) => {
    setSelectedBookForNotify(bookTitle);
    scrollToSection('#notify');
  };

  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const isDispatchView = cleanPath === '/dispatch';
  let legalType: LegalPageType | null = null;
  if (cleanPath === '/privacy-policy') legalType = 'privacy';
  else if (cleanPath === '/terms') legalType = 'terms';
  else if (cleanPath === '/refund-policy') legalType = 'refund';

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900">
      <PageLoader />
      <Navbar onNavigate={navigate} isDispatchView={isDispatchView || Boolean(legalType)} />
      <main>
        {legalType ? (
          <LegalPage type={legalType} onBack={() => navigate('/')} />
        ) : isDispatchView ? (
          <DispatchPage onBackToPress={() => navigate('/')} />
        ) : (
          <>
            <Hero onOpenDispatch={() => navigate('/dispatch')} />
            <BookCatalog onPreview={setPreviewBook} onNotify={handleNotify} />
            <ReadingPaths onPreview={setPreviewBook} />
            <NotifySection selectedBook={selectedBookForNotify} />
          </>
        )}
      </main>
      <Footer onNavigate={navigate} />
      <BookPreviewModal
        book={previewBook}
        onClose={() => setPreviewBook(null)}
        onNotify={handleNotify}
      />
    </div>
  );
}
