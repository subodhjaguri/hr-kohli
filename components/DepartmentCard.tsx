'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Icon from './Icon';
import type { Department } from '@/lib/data';

export default function DepartmentCard({ dept, i = 0 }: { dept: Department; i?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
    >
      <Link
        href={`/departments/${dept.slug}`}
        className="group relative block overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100 p-5 sm:p-6 card-hover"
      >
        <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${dept.accent} opacity-[0.08] blur-2xl group-hover:opacity-20 transition-opacity`} />
        <div className={`grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-2xl bg-gradient-to-br ${dept.accent} text-white shadow-soft`}>
          <Icon name={dept.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
        </div>
        <div className="mt-4 sm:mt-5 text-base sm:text-lg font-semibold text-ink-900 group-hover:text-brand-700">{dept.name}</div>
        <div className="mt-1 text-[13.5px] sm:text-sm text-ink-500 leading-relaxed">{dept.short}</div>
        <div className="mt-4 sm:mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
          Explore department
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    </motion.div>
  );
}
