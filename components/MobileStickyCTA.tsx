import Link from 'next/link';
import { Phone, Calendar, MessageCircle } from 'lucide-react';
import { HOSPITAL } from '@/lib/data';

export default function MobileStickyCTA() {
  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-30">
      <div className="absolute inset-x-0 -top-6 h-6 bg-gradient-to-t from-white/95 to-transparent pointer-events-none" aria-hidden />
      <div className="relative border-t border-ink-100 bg-white/95 backdrop-blur-xl shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.12)]">
        <div className="grid grid-cols-3 gap-1.5 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <a
            href={`tel:${HOSPITAL.phoneRaw}`}
            className="inline-flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-crimson-50 text-crimson-700 px-2 py-2.5 text-[11px] font-semibold ring-1 ring-crimson-100 active:scale-[0.98]"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <a
            href={`https://wa.me/${HOSPITAL.whatsapp.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-emerald-50 text-emerald-700 px-2 py-2.5 text-[11px] font-semibold ring-1 ring-emerald-100 active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <Link
            href="/appointment"
            className="inline-flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-brand-700 text-white px-2 py-2.5 text-[11px] font-semibold shadow-soft active:scale-[0.98]"
          >
            <Calendar className="h-4 w-4" />
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
