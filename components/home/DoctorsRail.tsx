'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import DoctorCard from '../DoctorCard';
import { DOCTORS } from '@/lib/data';

export default function DoctorsRail() {
  const rail = useRef<HTMLDivElement>(null);
  const scroll = (dir: 'l' | 'r') => {
    rail.current?.scrollBy({ left: (dir === 'l' ? -1 : 1) * 320, behavior: 'smooth' });
  };
  return (
    <section className="section">
      <div className="container-pad">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our Specialists"
            title={<>Senior doctors with a <span className="gradient-text">patient-first</span> approach.</>}
            subtitle="Meet the consultants leading care at HR Kohli Memorial Hospital — many of whom have served our community for decades."
          />
          <div className="flex items-center gap-2">
            <button onClick={() => scroll('l')} className="hidden sm:grid h-10 w-10 place-items-center rounded-full bg-white ring-1 ring-ink-200 text-ink-700 hover:text-brand-700">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => scroll('r')} className="hidden sm:grid h-10 w-10 place-items-center rounded-full bg-white ring-1 ring-ink-200 text-ink-700 hover:text-brand-700">
              <ChevronRight className="h-4 w-4" />
            </button>
            <Link href="/doctors" className="btn-ghost">View all <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>

        <div className="mt-10 lg:hidden flex gap-4 overflow-x-auto scrollbar-hide -mx-5 px-5 snap-x" ref={rail}>
          {DOCTORS.map((d, i) => (
            <div key={d.slug} className="min-w-[78%] sm:min-w-[44%] snap-start">
              <DoctorCard doctor={d} i={i} />
            </div>
          ))}
        </div>

        <div className="hidden lg:grid mt-10 grid-cols-4 gap-5">
          {DOCTORS.slice(0, 4).map((d, i) => (
            <DoctorCard key={d.slug} doctor={d} i={i} />
          ))}
        </div>
        <div className="hidden lg:grid mt-5 grid-cols-4 gap-5">
          {DOCTORS.slice(4, 8).map((d, i) => (
            <DoctorCard key={d.slug} doctor={d} i={i + 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
