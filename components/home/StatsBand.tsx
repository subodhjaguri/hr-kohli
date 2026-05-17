'use client';

import { motion } from 'framer-motion';
import { STATS } from '@/lib/data';
import AnimatedCounter from '../AnimatedCounter';

export default function StatsBand() {
  return (
    <section className="relative -mt-14 z-10">
      <div className="container-pad">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-3xl bg-ink-100 ring-1 ring-ink-100 overflow-hidden shadow-lift bg-white"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-white px-4 py-5 sm:px-6 sm:py-8 text-center">
              <div className="text-2xl sm:text-4xl lg:text-5xl font-display font-semibold gradient-text">
                <AnimatedCounter value={s.value} />
              </div>
              <div className="mt-1 sm:mt-2 text-[10px] sm:text-sm font-medium text-ink-500 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
