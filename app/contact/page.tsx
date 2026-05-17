'use client';

import { Mail, MapPin, MessageCircle, Phone, Send, Siren, Clock } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { HOSPITAL, DEPARTMENTS } from '@/lib/data';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>We’re always ready <span className="text-accent-300">to help you.</span></>}
        subtitle="Call, WhatsApp, walk in or send a message — we get back quickly."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <section className="section pt-0">
        <div className="container-pad -mt-16 relative z-10 grid lg:grid-cols-12 gap-6">
          {/* Cards */}
          <div className="lg:col-span-4 grid gap-4 self-start">
            <Card icon={Phone} title="Call directly" lines={[HOSPITAL.phone]} href={`tel:${HOSPITAL.phoneRaw}`} accent="from-brand-600 to-brand-800" />
            <Card icon={MessageCircle} title="WhatsApp consultation" lines={[HOSPITAL.phone]} href={`https://wa.me/${HOSPITAL.whatsapp.replace(/[^0-9]/g, '')}`} accent="from-emerald-500 to-accent-500" />
            <Card icon={Siren} title="Emergency 24×7" lines={['Walk-in or call ahead', HOSPITAL.phone]} href={`tel:${HOSPITAL.phoneRaw}`} accent="from-crimson-600 to-crimson-800" />
            <Card icon={Mail} title="Email" lines={[HOSPITAL.email]} href={`mailto:${HOSPITAL.email}`} accent="from-violet-500 to-fuchsia-500" />
            <Card icon={MapPin} title="Visit us" lines={[HOSPITAL.address]} accent="from-cyan-500 to-teal-500" />
            <Card icon={Clock} title="OPD timings" lines={[HOSPITAL.opdHours]} accent="from-indigo-500 to-blue-500" />
          </div>

          {/* Form */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl bg-white ring-1 ring-ink-100 shadow-soft p-6 sm:p-8">
              <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Message us</div>
              <h2 className="mt-2 heading-md">Send a message — we’ll reply soon.</h2>
              <form className="mt-6 grid sm:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
                <Field label="Full name"><input className="input" placeholder="Your name" /></Field>
                <Field label="Phone"><input className="input" placeholder="+91 9876543210" type="tel" /></Field>
                <Field label="Email"><input className="input" placeholder="you@email.com" type="email" /></Field>
                <Field label="Department">
                  <select className="input">
                    <option value="">Any</option>
                    {DEPARTMENTS.map((d) => (<option key={d.slug}>{d.name}</option>))}
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Subject">
                    <select className="input">
                      <option>Booking query</option>
                      <option>Booking not working</option>
                      <option>Booking cancellation</option>
                      <option>Emergency visit</option>
                      <option>Doctor’s availability</option>
                      <option>Service inquiry</option>
                      <option>Service complaint</option>
                      <option>Service feedback</option>
                      <option>Job vacancy</option>
                    </select>
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Message">
                    <textarea rows={5} className="input" placeholder="How can we help?" />
                  </Field>
                </div>
                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-ink-400">We never share your details with third parties.</div>
                  <button type="submit" className="btn-primary">
                    <Send className="h-4 w-4" /> Send message
                  </button>
                </div>
              </form>
            </div>

            <div className="mt-6 rounded-3xl overflow-hidden ring-1 ring-ink-100 bg-white">
              <iframe
                src={HOSPITAL.mapEmbed}
                loading="lazy"
                className="h-80 w-full"
                referrerPolicy="no-referrer-when-downgrade"
                title="Hospital location"
              />
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .input {
          width: 100%;
          border-radius: 0.9rem;
          background: white;
          border: 1px solid #e2e8f0;
          padding: 0.85rem 1rem;
          font-size: 0.875rem;
          color: #0f172a;
        }
        .input:focus { outline: none; border-color: #0e7490; box-shadow: 0 0 0 4px rgba(14, 116, 144, 0.12); }
      `}</style>
    </>
  );
}

function Card({ icon: Ic, title, lines, href, accent }: { icon: any; title: string; lines: string[]; href?: string; accent: string }) {
  const Body = (
    <div className="group rounded-3xl bg-white ring-1 ring-ink-100 p-5 flex items-start gap-4 card-hover">
      <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-soft shrink-0`}>
        <Ic className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <div className="text-xs font-semibold uppercase tracking-wider text-brand-700">{title}</div>
        {lines.map((l) => (<div key={l} className="text-sm text-ink-900 mt-0.5 break-words">{l}</div>))}
      </div>
    </div>
  );
  return href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{Body}</a> : Body;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-500 mb-1.5">{label}</span>
      {children}
    </label>
  );
}
