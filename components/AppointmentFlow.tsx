'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Check, ChevronDown, MessageCircle, Phone, Stethoscope, User } from 'lucide-react';
import Link from 'next/link';
import { DEPARTMENTS, DOCTORS, HOSPITAL } from '@/lib/data';

const STEPS = [
  { id: 1, title: 'Department', icon: Stethoscope },
  { id: 2, title: 'Doctor & Time', icon: Calendar },
  { id: 3, title: 'Your Details', icon: User },
  { id: 4, title: 'Confirmation', icon: Check },
];

const TIMES = ['10:00 AM', '10:45 AM', '11:30 AM', '12:15 PM', '01:00 PM', '01:45 PM', '03:00 PM', '03:45 PM'];

type State = {
  dept?: string;
  doctor?: string;
  date?: string;
  time?: string;
  name?: string;
  age?: string;
  gender?: string;
  phone?: string;
  email?: string;
  note?: string;
};

export default function AppointmentFlow({ initialDept, initialDoctor }: { initialDept?: string; initialDoctor?: string }) {
  const [step, setStep] = useState(initialDoctor ? 2 : initialDept ? 2 : 1);
  const [state, setState] = useState<State>({ dept: initialDept, doctor: initialDoctor });

  const filteredDoctors = useMemo(() => {
    if (!state.dept) return DOCTORS;
    const d = DEPARTMENTS.find((x) => x.slug === state.dept);
    if (!d) return DOCTORS;
    return DOCTORS.filter((doc) => d.doctors.includes(doc.slug));
  }, [state.dept]);

  const canNext = () => {
    if (step === 1) return !!state.dept;
    if (step === 2) return !!state.doctor && !!state.date && !!state.time;
    if (step === 3) return !!state.name && !!state.phone && (state.phone || '').replace(/\D/g, '').length >= 10;
    return false;
  };

  const next = () => setStep((s) => Math.min(4, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      {/* Mobile step indicator (compact horizontal) */}
      <div className="lg:hidden -mb-2">
        <div className="rounded-3xl bg-gradient-to-br from-brand-800 to-brand-950 text-white p-5">
          <div className="flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-[0.22em] text-brand-200">
            <span>Step {step} of {STEPS.length}</span>
            <span>{Math.round((step / STEPS.length) * 100)}%</span>
          </div>
          <div className="mt-2 font-display text-xl text-white">{STEPS[step - 1].title}</div>
          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {STEPS.map((s) => {
              const active = step === s.id;
              const done = step > s.id;
              return (
                <div key={s.id} className="space-y-1.5">
                  <div className={`h-1 rounded-full transition-all ${done ? 'bg-accent-500' : active ? 'bg-white' : 'bg-white/15'}`} />
                  <div className={`text-[10px] font-medium truncate ${active ? 'text-white' : 'text-white/50'}`}>{s.title}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <aside className="hidden lg:block lg:col-span-4">
        <div className="rounded-3xl bg-gradient-to-br from-brand-800 to-brand-950 text-white p-7 lg:sticky lg:top-28">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-200">Online Appointment</div>
          <div className="mt-2 font-display text-2xl">Book in 4 simple steps.</div>
          <p className="mt-3 text-sm text-white/70 leading-relaxed">
            Our team will confirm your slot via SMS and WhatsApp within 30 minutes during OPD hours.
          </p>

          <ol className="mt-7 space-y-4">
            {STEPS.map((s) => {
              const active = step === s.id;
              const done = step > s.id;
              return (
                <li key={s.id} className="flex items-start gap-3">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-2xl text-sm font-semibold transition ${
                      done ? 'bg-accent-500 text-white' : active ? 'bg-white text-brand-800 shadow-soft' : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {done ? <Check className="h-4 w-4" /> : s.id}
                  </span>
                  <div>
                    <div className={`text-xs font-semibold uppercase tracking-wider ${active ? 'text-white' : 'text-white/60'}`}>
                      Step {s.id}
                    </div>
                    <div className={`text-sm ${active ? 'text-white' : 'text-white/80'}`}>{s.title}</div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-8 border-t border-white/10 pt-5 space-y-3 text-sm">
            <a href={`tel:${HOSPITAL.phoneRaw}`} className="flex items-center gap-3 text-white/90 hover:text-white">
              <Phone className="h-4 w-4 text-brand-200" /> {HOSPITAL.phone}
            </a>
            <a
              href={`https://wa.me/${HOSPITAL.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-white/90 hover:text-white"
            >
              <MessageCircle className="h-4 w-4 text-brand-200" /> WhatsApp Consultation
            </a>
          </div>
        </div>
      </aside>

      <div className="lg:col-span-8">
        <div className="rounded-3xl bg-white ring-1 ring-ink-100 shadow-soft p-5 sm:p-8 min-h-[440px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Step 1</div>
                  <h2 className="mt-2 heading-md">Which department do you need?</h2>
                  <p className="mt-2 text-sm text-ink-500">Choose the speciality that best fits your concern.</p>
                  <div className="mt-6 grid sm:grid-cols-2 gap-3">
                    {DEPARTMENTS.map((d) => {
                      const active = state.dept === d.slug;
                      return (
                        <button
                          key={d.slug}
                          onClick={() => setState((s) => ({ ...s, dept: d.slug, doctor: undefined }))}
                          className={`text-left rounded-2xl p-4 ring-1 transition ${
                            active ? 'bg-brand-50 ring-brand-500 shadow-soft' : 'bg-white ring-ink-100 hover:bg-ink-50'
                          }`}
                        >
                          <div className="text-sm font-semibold text-ink-900">{d.name}</div>
                          <div className="mt-1 text-xs text-ink-500">{d.short}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Step 2</div>
                  <h2 className="mt-2 heading-md">Pick a doctor & a time.</h2>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredDoctors.map((d) => {
                      const active = state.doctor === d.slug;
                      return (
                        <button
                          key={d.slug}
                          onClick={() => setState((s) => ({ ...s, doctor: d.slug }))}
                          className={`group flex items-center gap-3 rounded-2xl p-3 ring-1 transition text-left ${
                            active ? 'bg-brand-50 ring-brand-500 shadow-soft' : 'bg-white ring-ink-100 hover:bg-ink-50'
                          }`}
                        >
                          <img src={d.image} alt={d.name} className="h-12 w-12 rounded-xl object-cover ring-1 ring-ink-100" />
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-ink-900 truncate">{d.name}</div>
                            <div className="text-[11px] text-ink-500 truncate">{d.specialty}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 grid sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-500 mb-1.5">Preferred date</span>
                      <input
                        type="date"
                        value={state.date || ''}
                        min={new Date().toISOString().slice(0, 10)}
                        onChange={(e) => setState((s) => ({ ...s, date: e.target.value }))}
                        className="w-full rounded-2xl border border-ink-100 px-4 py-3.5 text-sm focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-500 mb-1.5">Preferred time</span>
                      <div className="grid grid-cols-4 gap-2">
                        {TIMES.map((t) => {
                          const active = state.time === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setState((s) => ({ ...s, time: t }))}
                              className={`rounded-xl px-2 py-2 text-[12px] font-medium ring-1 transition ${
                                active ? 'bg-brand-700 text-white ring-brand-700' : 'bg-ink-50 text-ink-700 ring-transparent hover:bg-brand-50'
                              }`}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Step 3</div>
                  <h2 className="mt-2 heading-md">Your details</h2>
                  <div className="mt-6 grid sm:grid-cols-2 gap-4">
                    <Field label="Full name">
                      <input value={state.name || ''} onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))} type="text" className="input" placeholder="As on your ID" />
                    </Field>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Age">
                        <input value={state.age || ''} onChange={(e) => setState((s) => ({ ...s, age: e.target.value }))} type="number" className="input" placeholder="e.g. 32" />
                      </Field>
                      <Field label="Gender">
                        <div className="relative">
                          <select value={state.gender || ''} onChange={(e) => setState((s) => ({ ...s, gender: e.target.value }))} className="input appearance-none pr-8">
                            <option value="">Select</option>
                            <option>Female</option>
                            <option>Male</option>
                            <option>Other</option>
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400 pointer-events-none" />
                        </div>
                      </Field>
                    </div>
                    <Field label="Phone number">
                      <input value={state.phone || ''} onChange={(e) => setState((s) => ({ ...s, phone: e.target.value }))} type="tel" className="input" placeholder="+91 9876543210" />
                    </Field>
                    <Field label="Email (optional)">
                      <input value={state.email || ''} onChange={(e) => setState((s) => ({ ...s, email: e.target.value }))} type="email" className="input" placeholder="you@email.com" />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Reason for visit (optional)">
                        <textarea
                          value={state.note || ''}
                          onChange={(e) => setState((s) => ({ ...s, note: e.target.value }))}
                          rows={4}
                          className="input"
                          placeholder="A short description of what you’d like to discuss."
                        />
                      </Field>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="text-center py-8">
                  <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-accent-100 text-accent-600">
                    <Check className="h-10 w-10" />
                  </div>
                  <h2 className="mt-6 heading-md">You’re all set, {state.name?.split(' ')[0] || 'friend'}.</h2>
                  <p className="mt-3 text-sm text-ink-500 max-w-md mx-auto">
                    Your appointment request has been submitted. Our team will confirm via SMS and WhatsApp shortly.
                  </p>
                  <div className="mt-8 max-w-md mx-auto rounded-2xl bg-ink-50 p-5 text-left text-sm space-y-2">
                    <SummaryRow label="Department" value={DEPARTMENTS.find((d) => d.slug === state.dept)?.name || '—'} />
                    <SummaryRow label="Doctor" value={DOCTORS.find((d) => d.slug === state.doctor)?.name || '—'} />
                    <SummaryRow label="When" value={`${state.date || '—'} · ${state.time || '—'}`} />
                    <SummaryRow label="Phone" value={state.phone || '—'} />
                  </div>
                  <div className="mt-8 flex flex-wrap justify-center gap-2">
                    <Link href="/" className="btn-ghost">Back to home</Link>
                    <a href={`tel:${HOSPITAL.phoneRaw}`} className="btn-primary">
                      <Phone className="h-4 w-4" /> Call hospital
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {step < 4 && (
            <div className="mt-10 flex items-center justify-between border-t border-ink-100 pt-6">
              <button onClick={back} disabled={step === 1} className={`btn-ghost ${step === 1 ? 'opacity-0 pointer-events-none' : ''}`}>
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button onClick={next} disabled={!canNext()} className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                {step === 3 ? 'Confirm Booking' : 'Continue'} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        :global(.input) {
          width: 100%;
          border-radius: 0.9rem;
          background: white;
          border: 1px solid #e2e8f0;
          padding: 0.85rem 1rem;
          font-size: 0.875rem;
          color: #0f172a;
          transition: all .15s ease;
        }
        :global(.input):focus {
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
function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-ink-500">{label}</span>
      <span className="font-semibold text-ink-900 text-right">{value}</span>
    </div>
  );
}
