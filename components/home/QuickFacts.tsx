'use client';

import { motion } from 'framer-motion';
import Icon from '../Icon';
import { QUICK_FACTS } from '@/lib/data';

export default function QuickFacts() {
  return (
    <section className="section">
      <div className="container-pad">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {QUICK_FACTS.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05, margin: '0px 0px -40px 0px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
              className="group flex items-center gap-4 rounded-3xl bg-white ring-1 ring-ink-100 p-4 sm:p-5 card-hover"
            >
              <div className="grid h-12 w-12 sm:h-14 sm:w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 group-hover:from-brand-700 group-hover:to-brand-800 group-hover:text-white transition-colors">
                <Icon name={f.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-700">{f.title}</div>
                <div className="mt-1 text-sm text-ink-700">{f.subtitle}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
