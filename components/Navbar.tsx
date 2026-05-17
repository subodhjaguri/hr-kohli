'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Calendar, Search, Phone } from 'lucide-react';
import Logo from './Logo';
import { DEPARTMENTS, DOCTORS, HOSPITAL } from '@/lib/data';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Departments', href: '/departments', mega: 'departments' },
  { label: 'Doctors', href: '/doctors', mega: 'doctors' },
  { label: 'About', href: '/about' },
  { label: 'Articles', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled
          ? 'bg-white/80 backdrop-blur-xl border-b border-ink-100 shadow-glass'
          : 'bg-white/60 backdrop-blur-lg'
      )}
      onMouseLeave={() => setHovered(null)}
    >
      <div className="container-pad flex h-16 items-center justify-between lg:h-20">
        <Logo />

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setHovered(item.mega ?? null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                    active
                      ? 'text-brand-700'
                      : 'text-ink-700 hover:text-brand-700'
                  )}
                >
                  {item.label}
                  {item.mega && <ChevronDown className="h-3.5 w-3.5" />}
                </Link>
                {active && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-brand-600 to-accent-500"
                  />
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${HOSPITAL.phoneRaw}`}
            className="hidden xl:inline-flex items-center gap-2 rounded-full bg-ink-50 px-4 py-2 text-sm font-medium text-ink-700 hover:bg-brand-50 hover:text-brand-700"
          >
            <Phone className="h-4 w-4" />
            {HOSPITAL.phone}
          </a>
          <Link href="/appointment" className="hidden sm:inline-flex btn-primary !py-2.5 !px-5">
            <Calendar className="h-4 w-4" />
            Book Appointment
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid h-11 w-11 place-items-center rounded-full bg-ink-50 text-ink-900 hover:bg-ink-100"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mega menu */}
      <AnimatePresence>
        {hovered === 'departments' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 hidden lg:block border-t border-ink-100 bg-white/95 backdrop-blur-xl shadow-lift"
          >
            <div className="container-pad grid grid-cols-3 gap-3 py-8">
              {DEPARTMENTS.map((d) => (
                <Link
                  key={d.slug}
                  href={`/departments/${d.slug}`}
                  className="group rounded-2xl p-4 hover:bg-brand-50/60 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${d.accent} text-white shadow-soft`}>
                      <span className="text-sm font-bold">{d.name.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{d.name}</div>
                      <div className="text-xs text-ink-500 mt-0.5">{d.short}</div>
                    </div>
                  </div>
                </Link>
              ))}
              <div className="col-span-3 mt-2 flex items-center justify-between rounded-2xl bg-gradient-to-r from-brand-700 to-brand-900 p-5 text-white">
                <div>
                  <div className="text-sm font-semibold">Looking for a specific specialist?</div>
                  <div className="text-xs text-white/70 mt-0.5">Browse all our doctors and book directly.</div>
                </div>
                <Link href="/doctors" className="btn-accent !py-2.5 !px-5 !bg-white !text-brand-800 hover:!bg-brand-50">
                  Find a Doctor
                </Link>
              </div>
            </div>
          </motion.div>
        )}
        {hovered === 'doctors' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 hidden lg:block border-t border-ink-100 bg-white/95 backdrop-blur-xl shadow-lift"
          >
            <div className="container-pad grid grid-cols-4 gap-3 py-8">
              {DOCTORS.slice(0, 4).map((d) => (
                <Link
                  key={d.slug}
                  href={`/doctors/${d.slug}`}
                  className="group flex items-center gap-3 rounded-2xl p-3 hover:bg-brand-50/60"
                >
                  <img
                    src={d.image}
                    alt={d.name}
                    className="h-12 w-12 rounded-xl object-cover ring-1 ring-ink-100"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-ink-900 truncate group-hover:text-brand-700">{d.name}</div>
                    <div className="text-xs text-ink-500 truncate">{d.specialty}</div>
                  </div>
                </Link>
              ))}
              <div className="col-span-4 flex items-center justify-between rounded-2xl bg-ink-50 p-5">
                <div>
                  <div className="text-sm font-semibold text-ink-900">View all specialists</div>
                  <div className="text-xs text-ink-500 mt-0.5">Filter by speciality, availability and experience.</div>
                </div>
                <Link href="/doctors" className="btn-primary !py-2.5 !px-5">Browse Doctors</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 top-16 z-30 bg-ink-900/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white shadow-lift border-t border-ink-100"
            >
              <div className="container-pad py-4">
                <div className="space-y-1">
                  {NAV.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-semibold text-ink-900 hover:bg-brand-50"
                    >
                      {item.label}
                      <ChevronDown className="h-4 w-4 -rotate-90 text-ink-400" />
                    </Link>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a href={`tel:${HOSPITAL.phoneRaw}`} className="btn-ghost !py-3">
                    <Phone className="h-4 w-4" /> Call
                  </a>
                  <Link href="/appointment" className="btn-primary !py-3">
                    <Calendar className="h-4 w-4" /> Book
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
