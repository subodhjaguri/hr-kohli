import Link from 'next/link';
import Image from 'next/image';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Hari Ram Kohli Memorial Hospital">
      <div
        className={
          light
            ? 'relative grid h-12 w-12 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-white/20'
            : 'relative grid h-12 w-12 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-ink-100'
        }
      >
        <Image
          src="/logo.webp"
          alt=""
          width={44}
          height={44}
          priority
          className="h-9 w-9 object-contain"
        />
      </div>
      <div className="leading-tight">
        <div
          className={`font-display text-base font-semibold tracking-tight ${
            light ? 'text-white' : 'text-ink-900'
          }`}
        >
          Hari Ram Kohli
        </div>
        <div
          className={`text-[10px] uppercase tracking-[0.22em] ${
            light ? 'text-white/70' : 'text-crimson-700'
          }`}
        >
          Memorial Hospital
        </div>
      </div>
    </Link>
  );
}
