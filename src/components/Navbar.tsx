import { useState, useEffect, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Bell, ArrowUpRight } from 'lucide-react';
import { scrollToSection } from '../utils/smoothScroll';

const NAV_LINKS = [
  { label: 'Catalog', href: '#catalog' },
  { label: 'Reading Paths', href: '#paths' },
  { label: 'Reader Vault', href: '#vault' },
  { label: 'Dispatch (Paid)', href: '/dispatch' },
  { label: 'Notify Me', href: '#notify' },
];

interface NavbarProps {
  onNavigate?: (path: string) => void;
  isDispatchView?: boolean;
}

export function Navbar({ onNavigate, isDispatchView = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (href === '/dispatch') {
      onNavigate?.('/dispatch');
      return;
    }
    if (isDispatchView && onNavigate) {
      onNavigate('/');
      setTimeout(() => scrollToSection(href), 80);
      return;
    }
    scrollToSection(href);
  };

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b border-slate-900/10 bg-[#FAF9F5]/95 py-3 backdrop-blur-md shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a
          href="#"
          onClick={(e) => handleNavClick(e, '#')}
          className="group flex items-center gap-3"
        >
          <img
            src="/logo-full.png"
            alt="Pragminds"
            className="h-8 w-auto object-contain sm:h-9"
          />
          <span className="rounded-full border border-slate-900 bg-amber-400 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold tracking-wider text-slate-900 uppercase">
            Press
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-900/15 bg-white px-2 py-1.5 shadow-sm md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://www.pragminds.dev/"
            className="inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium text-blue-800 transition-colors hover:bg-blue-50"
          >
            <span>pragminds.dev</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/dispatch"
            onClick={(e) => handleNavClick(e, '/dispatch')}
            className="inline-flex items-center gap-2 rounded-full border-2 border-slate-900 bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-900 shadow-[3px_3px_0px_0px_#0F172A] transition-transform hover:-translate-y-0.5"
          >
            <Bell className="h-4 w-4 text-slate-900" />
            <span>Subscribe to Dispatch</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-slate-900 bg-white text-slate-900 md:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b-2 border-slate-900 bg-[#FAF9F5] md:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/dispatch"
                onClick={(e) => handleNavClick(e, '/dispatch')}
                className="mt-1 rounded-lg border-2 border-slate-900 bg-amber-400 px-3 py-2.5 text-center text-sm font-bold text-slate-900"
              >
                Subscribe to Dispatch
              </a>
              <a
                href="https://www.pragminds.dev/"
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-blue-800 hover:bg-blue-50"
              >
                Back to pragminds.dev &rarr;
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
