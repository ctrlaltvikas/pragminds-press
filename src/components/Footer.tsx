export function Footer() {
  return (
    <footer className="border-t-2 border-slate-900 bg-slate-950 py-12 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white p-1.5">
            <img src="/logo-icon.png" alt="Pragminds Icon" className="h-full w-full object-contain" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-white">PRAGMINDS PRESS</p>
            <p className="text-xs text-slate-400">
              Publishing Arm of Pragminds &bull; Knowledge Engineered for Builders &amp; Leaders.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs">
          <a href="https://www.pragminds.dev/" className="hover:text-white">
            pragminds.dev
          </a>
          <a href="https://blog.pragminds.dev/" className="hover:text-white">
            blog.pragminds.dev
          </a>
          <a href="mailto:contact@pragminds.dev" className="font-mono-tech text-amber-300 hover:text-amber-200">
            contact@pragminds.dev
          </a>
        </div>

        <p className="text-xs text-slate-500">&copy; 2026 Pragminds Press. All rights reserved.</p>
      </div>
    </footer>
  );
}
