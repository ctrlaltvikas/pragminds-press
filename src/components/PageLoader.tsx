import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF9F5]"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-slate-900 bg-white p-3.5 shadow-[6px_6px_0px_0px_#0F172A]"
            >
              <img
                src="/logo-icon.png"
                alt="Pragminds Press Loader"
                className="h-full w-full object-contain"
              />
            </motion.div>

            <div className="mt-6 h-1.5 w-40 overflow-hidden rounded-full border border-slate-900/20 bg-slate-200">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-slate-900"
              />
            </div>

            <p className="mt-3 font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-slate-600 uppercase">
              PRESS.PRAGMINDS.DEV
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
