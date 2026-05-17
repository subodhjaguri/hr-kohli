'use client';

import { motion } from 'framer-motion';
import SectionHeading from '../SectionHeading';
import { INSURANCE_PANELS } from '@/lib/data';

export default function InsurancePanels() {
  return (
    <section className="section">
      <div className="container-pad">
        <SectionHeading
          eyebrow="Cashless & TPA"
          title={<>Insurance & <span className="gradient-text">TPA partners.</span></>}
          subtitle="We are empanelled with leading insurers, TPAs and government health schemes — making your visit smoother."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05, margin: '0px 0px -40px 0px' }}
          transition={{ duration: 0.6 }}
          className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3"
        >
          {INSURANCE_PANELS.map((p) => (
            <div
              key={p.name}
              title={p.name}
              className="group grid place-items-center rounded-2xl bg-white ring-1 ring-ink-100 p-4 sm:p-5 h-20 sm:h-24 card-hover"
            >
              <img
                src={p.logo}
                alt={p.name}
                loading="lazy"
                className="max-h-12 max-w-[80%] object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
