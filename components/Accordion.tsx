'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-ink-100 rounded-3xl bg-white ring-1 ring-ink-100">
      {items.map((it, idx) => (
        <div key={it.q}>
          <button
            onClick={() => setOpen(open === idx ? null : idx)}
            className="flex w-full items-center justify-between gap-4 p-6 text-left hover:bg-brand-50/40 transition-colors"
          >
            <span className="text-sm sm:text-base font-semibold text-ink-900">{it.q}</span>
            <span
              className={`grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-brand-700 transition-transform ${
                open === idx ? 'rotate-45' : ''
              }`}
            >
              <Plus className="h-4 w-4" />
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === idx && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 -mt-1 text-sm text-ink-500 leading-relaxed">{it.a}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
