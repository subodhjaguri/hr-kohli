'use client';

import { motion } from 'framer-motion';
import Icon from '../Icon';
import SectionHeading from '../SectionHeading';
import { WHY_US } from '@/lib/data';

export default function WhyUs() {
  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-mesh opacity-40" aria-hidden />
      <div className="container-pad">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={<>The best for your health — <span className="gradient-text">delivered with care.</span></>}
          subtitle="A people-led hospital with modern infrastructure, experienced doctors and the patience to listen."
          align="center"
        />
        <div className="mt-10 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {WHY_US.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05, margin: '0px 0px -40px 0px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
              className="relative rounded-3xl bg-white ring-1 ring-ink-100 p-5 sm:p-7 card-hover overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-brand-100/50 blur-2xl" aria-hidden />
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 text-white shadow-soft">
                <Icon name={w.icon} className="h-6 w-6" />
              </div>
              <div className="mt-4 sm:mt-5 text-base sm:text-lg font-semibold text-ink-900">{w.title}</div>
              <div className="mt-1.5 text-sm text-ink-500 leading-relaxed">{w.body}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
