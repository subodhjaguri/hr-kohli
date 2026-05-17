import { Phone, Clock, MapPin, Siren } from 'lucide-react';
import { HOSPITAL } from '@/lib/data';

export default function EmergencyStrip() {
  return (
    <div className="hidden md:block bg-ink-950 text-white">
      <div className="container-pad flex h-10 items-center justify-between text-[12.5px]">
        <div className="flex items-center gap-6 text-white/75">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-3.5 w-3.5" /> OPD: {HOSPITAL.opdHours}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" /> {HOSPITAL.address}
          </span>
        </div>
        <a
          href={`tel:${HOSPITAL.phoneRaw}`}
          className="group inline-flex items-center gap-2.5 font-semibold text-white"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-crimson-600 px-2.5 py-0.5 text-[11px] uppercase tracking-wider">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-white opacity-70 animate-ping" />
              <span className="absolute inset-0 rounded-full bg-white" />
            </span>
            <Siren className="h-3 w-3" />
            Emergency 24×7
          </span>
          <span className="text-white group-hover:text-crimson-200 inline-flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5" />
            {HOSPITAL.phone}
          </span>
        </a>
      </div>
    </div>
  );
}
