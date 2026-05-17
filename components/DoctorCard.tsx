'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, Clock, Stethoscope } from 'lucide-react';
import type { Doctor } from '@/lib/data';

export default function DoctorCard({ doctor, i = 0 }: { doctor: Doctor; i?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
      className="group relative overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100 card-hover"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-brand-50 to-cyan-50">
        <img
          src={doctor.image}
          alt={doctor.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-white/60">
          <Stethoscope className="h-3 w-3" /> {doctor.specialty}
        </span>
        <Link
          href={`/appointment?doctor=${doctor.slug}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur px-3 py-1.5 text-[11px] font-semibold text-ink-900 hover:bg-white shadow-soft opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
        >
          <Calendar className="h-3 w-3" /> Book
        </Link>
      </div>
      <div className="p-4 sm:p-5">
        <Link href={`/doctors/${doctor.slug}`} className="block">
          <div className="text-[15px] sm:text-base font-semibold text-ink-900 group-hover:text-brand-700 leading-snug">{doctor.name}</div>
        </Link>
        <div className="mt-0.5 text-[11px] sm:text-xs text-ink-500 line-clamp-1">{doctor.title}</div>
        <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] sm:text-[12px] text-ink-500">
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5 text-brand-600 shrink-0" />
            <span className="truncate">{doctor.qualifications}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-brand-600 shrink-0" />
            {doctor.experience}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
