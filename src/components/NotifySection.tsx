import { useEffect, useState, type FormEvent } from 'react';
import { Bell, CheckCircle2, Send } from 'lucide-react';
import { FLAGSHIP_BOOKS } from '../data/catalog';

interface NotifySectionProps {
  selectedBook: string;
}

const EMAIL = 'contact@pragminds.dev';

export function NotifySection({ selectedBook }: NotifySectionProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    interest: selectedBook || 'All Flagship Releases',
  });

  useEffect(() => {
    if (selectedBook) {
      setFormData((prev) => ({ ...prev, interest: selectedBook }));
      setStatus('idle');
    }
  }, [selectedBook]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

    if (accessKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `[Pragminds Press Launch List] ${formData.interest} — ${formData.name}`,
            from_name: formData.name,
            ...formData,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setStatus('success');
          setFormData({
            name: '',
            email: '',
            organization: '',
            interest: 'All Flagship Releases',
          });
          return;
        }
      } catch {
        setStatus('error');
        return;
      }
    }

    const subject = encodeURIComponent(
      `[press.pragminds.dev] Notify on Launch — ${formData.interest}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nOrganization: ${formData.organization || 'N/A'}\nBook Interest: ${formData.interest}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatus('success');
  };

  return (
    <section id="notify" className="bg-paper-dots relative border-t-2 border-slate-900 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-3xl border-2 border-slate-900 bg-white p-8 shadow-[8px_8px_0px_0px_#0F172A] sm:p-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/20 bg-amber-50 px-3.5 py-1 font-mono-tech text-xs font-semibold text-amber-800">
                <Bell className="h-3.5 w-3.5" />
                <span>Early Reader List</span>
              </div>
              <h2 className="mt-4 font-editorial text-3xl font-bold text-slate-900">
                Get Notified on Launch.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Join our founding reader list to receive launch alerts, Amazon KDP &amp; direct
                edition links, and free access to the Companion Reader Vault checklists.
              </p>
              <p className="mt-4 font-mono-tech text-xs text-slate-500">
                Zero spam. Only release announcements from Pragminds Press.
              </p>
            </div>

            <div className="lg:col-span-7">
              {status === 'success' ? (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border-2 border-emerald-700 bg-emerald-50 p-8 text-center">
                  <CheckCircle2 className="h-11 w-11 text-emerald-700" />
                  <h3 className="mt-3 font-editorial text-2xl font-bold text-slate-900">
                    You&apos;re on the Launch List.
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    We will notify you first as soon as{' '}
                    <span className="font-semibold text-slate-900">{formData.interest}</span> goes
                    live.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-5 rounded-full border-2 border-slate-900 bg-white px-5 py-2 text-xs font-bold text-slate-900"
                  >
                    Register Another Reader
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 rounded-2xl border-2 border-slate-900 bg-[#FAF9F5] p-6"
                >
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Snow"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-slate-900"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-slate-900"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Organization (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="Bank / Cooperative / Enterprise"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-slate-900"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Notify Me About
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-900"
                    >
                      <option>All Flagship Releases</option>
                      {FLAGSHIP_BOOKS.map((b) => (
                        <option key={b.id} value={b.title}>
                          {b.code}: {b.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {status === 'error' && (
                    <p className="text-xs font-medium text-rose-600">
                      Could not submit right now. Please email {EMAIL} directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-900 bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-[4px_4px_0px_0px_#D97706] transition-transform hover:-translate-y-0.5 hover:bg-slate-800 disabled:opacity-60"
                  >
                    <span>{status === 'submitting' ? 'Joining...' : 'Notify Me on Launch'}</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
