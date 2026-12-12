interface FooterProps {
  onNavigate?: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <footer className="border-t-2 border-slate-900 bg-slate-950 py-14 text-slate-300">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 border-b border-slate-800 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white p-1.5">
                <img src="/logo-icon.png" alt="Pragminds Icon" className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="text-sm font-bold tracking-tight text-white">
                  PRAGMINDS PRESS &bull; PRAGMINDS TECHNOLOGIES LLP
                </p>
                <p className="text-xs text-slate-400">
                  Knowledge Engineered for Builders &amp; Institutional Leaders.
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Registered Office: Khargone, Madhya Pradesh – 451001, India
              <br />
              LLPIN: ACN-8834 &bull; UDYAM: UDYAM-MP-28-0051193
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Ecosystem
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
              <a href="https://www.pragminds.dev/" className="hover:text-white">
                www.pragminds.dev
              </a>
              <a href="https://blog.pragminds.dev/" className="hover:text-white">
                blog.pragminds.dev
              </a>
              <a
                href="/dispatch"
                onClick={(e) => handleLink(e, '/dispatch')}
                className="text-amber-300 hover:text-amber-200"
              >
                The Pragminds Dispatch
              </a>
              <a href="mailto:contact@pragminds.dev" className="font-mono-tech text-slate-200 hover:text-white">
                contact@pragminds.dev
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Legal &amp; Policies
            </p>
            <div className="mt-3 flex flex-col gap-2 text-xs">
              <a href="/privacy-policy" onClick={(e) => handleLink(e, '/privacy-policy')} className="hover:text-white">
                Privacy Policy
              </a>
              <a href="/terms" onClick={(e) => handleLink(e, '/terms')} className="hover:text-white">
                Terms &amp; Conditions
              </a>
              <a href="/refund-policy" onClick={(e) => handleLink(e, '/refund-policy')} className="hover:text-white">
                Refund &amp; Cancellation Policy
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <p>&copy; 2026 Pragminds Technologies LLP. All rights reserved.</p>
          <p>Contact: contact@pragminds.dev</p>
        </div>
      </div>
    </footer>
  );
}
