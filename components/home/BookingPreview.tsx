'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Stethoscope, Clock4, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../SectionHeading';

const STEPS = [
  { icon: Stethoscope, title: 'Choose Department', body: 'Pick the speciality that fits your need — orthopaedics, gynaec, dental, more.' },
  { icon: Calendar, title: 'Pick Doctor & Time', body: 'See live availability for the doctor of your choice and select a slot.' },
  { icon: Clock4, title: 'Quick Patient Details', body: 'A few details — name, age, phone — and a short note about your concern.' },
  { icon: CheckCircle2, title: 'You’re Confirmed', body: 'Instant SMS / WhatsApp confirmation with arrival instructions.' },
];

export default function BookingPreview() {
  return (
    <section className="section bg-ink-50/60">
      <div className="container-pad">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <SectionHeading
              eyebrow="Online Booking"
              title={<>Book a consultation in <span className="gradient-text">under 60 seconds.</span></>}
              subtitle="Skip the queue. Our modern booking flow makes it easy to find a doctor and confirm a time on your phone."
            />
            <Link href="/appointment" className="btn-primary mt-8">
              Start Booking <Calendar className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05, margin: '0px 0px -40px 0px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-3xl bg-white ring-1 ring-ink-100 p-5 sm:p-6 card-hover"
              >
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-700 text-white shadow-soft">
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-700">Step {i + 1}</div>
                <div className="mt-1 text-base font-semibold text-ink-900">{s.title}</div>
                <div className="mt-2 text-sm text-ink-500 leading-relaxed">{s.body}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
