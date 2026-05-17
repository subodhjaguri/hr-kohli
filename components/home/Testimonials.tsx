'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import { TESTIMONIALS } from '@/lib/data';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % TESTIMONIALS.length);
  const prev = () => setI((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, []);

  const t = TESTIMONIALS[i];
  return (
    <section className="section bg-ink-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 -z-0 bg-mesh opacity-30" aria-hidden />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[110%] rounded-full bg-brand-700/20 blur-3xl" aria-hidden />

      <div className="container-pad relative">
        <SectionHeading
          eyebrow="Patient stories"
          title={<span className="text-white">Care you can <span className="bg-gradient-to-r from-brand-200 via-cyan-300 to-accent-300 bg-clip-text text-transparent">feel.</span></span>}
          subtitle={<span className="text-white/70">Real words from our patients — orthopaedic recoveries, deliveries, dentistry and more.</span>}
          align="center"
        />

        <div className="relative mt-12 max-w-3xl mx-auto">
          <Quote className="absolute -top-4 -left-2 h-16 w-16 text-white/10" aria-hidden />
          <AnimatePresence mode="wait">
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-3xl bg-white/5 ring-1 ring-white/10 backdrop-blur-xl p-6 sm:p-10 text-center"
            >
              <div className="flex justify-center gap-0.5 text-amber-300">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 text-[17px] sm:text-xl font-display leading-relaxed">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-7 inline-flex items-center gap-3">
                <img src={t.image} alt={t.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-white/20" />
                <div className="text-left">
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-white/60">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button onClick={prev} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/20" aria-label="Previous">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-6 bg-brand-300' : 'w-1.5 bg-white/25'}`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 hover:bg-white/20" aria-label="Next">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
