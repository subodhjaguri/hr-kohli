'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Search, Phone, ShieldCheck, Star, Users } from 'lucide-react';
import { HOSPITAL } from '@/lib/data';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background image + overlays */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=2400&q=80&auto=format&fit=crop"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-950/85 via-brand-900/75 to-brand-800/60" />
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
      </div>

      <div className="container-pad pt-10 pb-20 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-white">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white ring-1 ring-white/20"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-accent-400" />
              Trusted multi-speciality care · Dehradun
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-5 font-display text-[30px] sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight leading-[1.08]"
            >
              Compassionate care.
              <br />
              <span className="bg-gradient-to-r from-white via-brand-100 to-accent-300 bg-clip-text text-transparent">
                Modern medicine.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-5 max-w-xl text-[15px] sm:text-lg text-white/80 leading-relaxed"
            >
              For more than three decades, families across Dehradun have trusted{' '}
              {HOSPITAL.legalName} for orthopaedics, gynaecology, dentistry, diagnostics and 24×7 emergency care — delivered with warmth and precision.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              <Link href="/appointment" className="btn-primary !bg-white !text-brand-800 hover:!bg-brand-50">
                <Calendar className="h-4 w-4" />
                Book Appointment
              </Link>
              <Link href="/doctors" className="btn-ghost !bg-white/10 !text-white !ring-white/25 hover:!bg-white/15">
                <Search className="h-4 w-4" />
                Find a Doctor
              </Link>
              <a href={`tel:${HOSPITAL.phoneRaw}`} className="hidden sm:inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-white/85 hover:text-white">
                <Phone className="h-4 w-4 text-accent-400" />
                {HOSPITAL.phone}
              </a>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-10 grid grid-cols-3 max-w-xl gap-4 sm:gap-6"
            >
              {[
                { icon: Star, label: '4.8★ patient rating', sub: 'verified Google reviews' },
                { icon: Users, label: '50,000+', sub: 'patients treated' },
                { icon: ShieldCheck, label: '15+ insurers', sub: 'cashless empanelled' },
              ].map(({ icon: Ic, label, sub }) => (
                <div key={label} className="border-l border-white/15 pl-3 sm:pl-4 first:border-0 first:pl-0">
                  <div className="flex items-center gap-1.5 sm:gap-2 text-[12.5px] sm:text-sm font-semibold text-white">
                    <Ic className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent-400 shrink-0" /> {label}
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/60 mt-0.5">{sub}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <BookingCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BookingCard() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-white/40 to-white/10 blur-2xl" aria-hidden />
      <div className="relative rounded-[1.4rem] sm:rounded-[1.6rem] bg-white/95 backdrop-blur-2xl ring-1 ring-white/60 shadow-lift p-5 sm:p-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-700">Quick Booking</div>
            <div className="mt-1 text-xl font-semibold text-ink-900">Schedule a consultation</div>
          </div>
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-700 text-white">
            <Calendar className="h-5 w-5" />
          </span>
        </div>

        <form className="mt-5 grid gap-3" onSubmit={(e) => e.preventDefault()}>
          <Field label="Department">
            <select className="form-input">
              <option>Orthopaedics</option>
              <option>Obstetrics & Gynaecology</option>
              <option>Dentistry</option>
              <option>General Medicine</option>
              <option>Diagnostics</option>
            </select>
          </Field>
          <Field label="Preferred Date">
            <input type="date" className="form-input" />
          </Field>
          <Field label="Your Phone">
            <input type="tel" placeholder="+91 9876543210" className="form-input" />
          </Field>
          <Link href="/appointment" className="btn-primary w-full mt-2">
            Continue Booking
          </Link>
          <div className="text-center text-[11px] text-ink-400">
            By continuing you agree to our privacy policy. We never share your data.
          </div>
        </form>
      </div>
      <style jsx>{`
        :global(.form-input) {
          width: 100%;
          border-radius: 0.9rem;
          background: white;
          border: 1px solid #e2e8f0;
          padding: 0.75rem 0.95rem;
          font-size: 0.875rem;
          color: #0f172a;
          transition: all .15s ease;
        }
        :global(.form-input):focus {
          outline: none;
          border-color: #0e7490;
          box-shadow: 0 0 0 4px rgba(14, 116, 144, 0.12);
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-500 mb-1.5">{label}</span>
      {children}
    </label>
  );
}
