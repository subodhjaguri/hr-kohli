'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { HOSPITAL } from '@/lib/data';

export default function FloatingCTAs() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-[5.5rem] right-3 z-30 flex flex-col gap-2.5 lg:bottom-6 lg:right-4 lg:gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="top"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="grid h-10 w-10 lg:h-12 lg:w-12 place-items-center rounded-full bg-white shadow-lift ring-1 ring-ink-200 text-ink-700 hover:text-brand-700"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={`tel:${HOSPITAL.phoneRaw}`}
        className="relative group grid h-12 w-12 lg:h-14 lg:w-14 place-items-center rounded-full bg-gradient-to-br from-crimson-600 to-crimson-800 text-white shadow-lift"
        aria-label="Emergency call"
      >
        <Phone className="h-5 w-5" />
        <span className="absolute inset-0 rounded-full bg-crimson-400/60 animate-ping" aria-hidden />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 lg:block">
          Emergency 24×7
        </span>
      </a>

      <a
        href={`https://wa.me/${HOSPITAL.whatsapp.replace(/[^0-9]/g, '')}`}
        target="_blank"
        rel="noreferrer"
        className="relative group grid h-12 w-12 lg:h-14 lg:w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift"
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 lg:block">
          WhatsApp Consultation
        </span>
      </a>
    </div>
  );
}
