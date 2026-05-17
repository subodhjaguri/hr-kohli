import Link from 'next/link';
import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { HOSPITAL } from '@/lib/data';

export default function CTABand() {
  return (
    <section className="section">
      <div className="container-pad">
        <div className="relative overflow-hidden rounded-[1.6rem] sm:rounded-[2rem] bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 p-7 sm:p-12 lg:p-16 text-white">
          <div className="absolute inset-0 opacity-30 bg-mesh pointer-events-none" aria-hidden />
          <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-accent-400/20 blur-3xl pointer-events-none" aria-hidden />
          <div className="relative grid lg:grid-cols-5 gap-7 lg:gap-8 items-center">
            <div className="lg:col-span-3">
              <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-brand-200">Ready when you are</div>
              <h3 className="mt-3 font-display text-[26px] leading-[1.15] sm:text-4xl lg:text-5xl font-semibold tracking-tight">
                Speak to a specialist today.
              </h3>
              <p className="mt-3 max-w-xl text-[14.5px] sm:text-base text-white/75 leading-relaxed">
                Online booking, walk-ins, WhatsApp consultation or direct call — choose whatever works for you.
              </p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3 lg:justify-end">
              <Link href="/appointment" className="btn-primary !bg-white !text-brand-800 hover:!bg-brand-50 col-span-2 sm:col-span-1">
                <Calendar className="h-4 w-4" /> Book Online
              </Link>
              <a
                href={`https://wa.me/${HOSPITAL.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost !bg-white/10 !text-white !ring-white/25 hover:!bg-white/15"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a href={`tel:${HOSPITAL.phoneRaw}`} className="btn-ghost !bg-white/10 !text-white !ring-white/25 hover:!bg-white/15">
                <Phone className="h-4 w-4" /> Call now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
