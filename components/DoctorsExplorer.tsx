'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import DoctorCard from './DoctorCard';
import { DOCTORS, DEPARTMENTS } from '@/lib/data';

export default function DoctorsExplorer() {
  const [q, setQ] = useState('');
  const [specialty, setSpecialty] = useState<string>('All');

  const specialties = useMemo(() => ['All', ...Array.from(new Set(DOCTORS.map((d) => d.specialty)))], []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return DOCTORS.filter((d) => {
      const matchSpec = specialty === 'All' || d.specialty === specialty;
      const matchQ =
        !term ||
        d.name.toLowerCase().includes(term) ||
        d.title.toLowerCase().includes(term) ||
        d.qualifications.toLowerCase().includes(term) ||
        d.expertise.some((e) => e.toLowerCase().includes(term));
      return matchSpec && matchQ;
    });
  }, [q, specialty]);

  return (
    <div>
      <div className="rounded-3xl bg-white ring-1 ring-ink-100 shadow-soft p-4 sm:p-5 -mt-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, qualification, or expertise"
              className="w-full rounded-2xl border border-ink-100 bg-white pl-11 pr-10 py-3.5 text-sm focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none"
            />
            {q && (
              <button onClick={() => setQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide lg:flex-wrap">
            {specialties.map((s) => (
              <button
                key={s}
                onClick={() => setSpecialty(s)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  specialty === s ? 'bg-brand-700 text-white shadow-soft' : 'bg-ink-50 text-ink-700 hover:bg-brand-50 hover:text-brand-700'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between text-sm">
        <div className="text-ink-500">
          Showing <span className="font-semibold text-ink-900">{filtered.length}</span> of {DOCTORS.length} specialists
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl bg-white ring-1 ring-ink-100 p-12 text-center">
          <div className="text-sm font-semibold text-ink-900">No specialists match your search.</div>
          <div className="mt-1 text-sm text-ink-500">Try a different keyword or change the filter.</div>
        </div>
      ) : (
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((d, i) => (
            <DoctorCard key={d.slug} doctor={d} i={i} />
          ))}
        </div>
      )}
    </div>
  );
}
