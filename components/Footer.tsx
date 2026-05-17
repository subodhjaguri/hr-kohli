import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Send } from 'lucide-react';
import Logo from './Logo';
import { HOSPITAL, DEPARTMENTS } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="relative mt-16 sm:mt-24 bg-ink-950 text-ink-200 overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-mesh opacity-50 pointer-events-none" />
      <div aria-hidden className="absolute -top-40 left-1/2 -translate-x-1/2 h-80 w-[120%] rounded-full bg-brand-700/20 blur-3xl" />

      <div className="relative container-pad pt-14 pb-8 sm:pt-20 sm:pb-10">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Logo light />
            <p className="text-sm text-ink-400 max-w-sm leading-relaxed">
              Affordable, quality multi-speciality care in Dehradun for more than three decades — orthopaedics, gynaecology, dentistry, diagnostics and 24×7 emergency.
            </p>
            <div className="space-y-3 text-sm">
              <a href={`tel:${HOSPITAL.phoneRaw}`} className="flex items-center gap-3 text-ink-200 hover:text-white">
                <Phone className="h-4 w-4 text-brand-300" />
                {HOSPITAL.phone}
              </a>
              <a href={`mailto:${HOSPITAL.email}`} className="flex items-center gap-3 text-ink-200 hover:text-white">
                <Mail className="h-4 w-4 text-brand-300" />
                {HOSPITAL.email}
              </a>
              <div className="flex items-start gap-3 text-ink-300">
                <MapPin className="h-4 w-4 text-brand-300 mt-0.5" />
                <span>{HOSPITAL.address}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2">
              {[
                { Icon: Facebook, href: HOSPITAL.socials.facebook },
                { Icon: Instagram, href: HOSPITAL.socials.instagram },
                { Icon: Youtube, href: HOSPITAL.socials.youtube },
              ].map(({ Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10 hover:bg-white/10 hover:ring-brand-400 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterHeading>Hospital</FooterHeading>
            <FooterLinks
              links={[
                { label: 'About Us', href: '/about' },
                { label: 'Doctors', href: '/doctors' },
                { label: 'Departments', href: '/departments' },
                { label: 'Articles', href: '/blog' },
                { label: 'Contact', href: '/contact' },
              ]}
            />
          </div>
          <div className="lg:col-span-3">
            <FooterHeading>Specialities</FooterHeading>
            <FooterLinks
              links={DEPARTMENTS.slice(0, 8).map((d) => ({
                label: d.name,
                href: `/departments/${d.slug}`,
              }))}
            />
          </div>
          <div className="lg:col-span-3 space-y-4">
            <FooterHeading>Newsletter</FooterHeading>
            <p className="text-sm text-ink-400 leading-relaxed">
              Health tips, doctor updates and articles — straight to your inbox. No spam, ever.
            </p>
            <form className="flex items-center rounded-full bg-white/5 ring-1 ring-white/10 focus-within:ring-brand-400">
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder:text-ink-400 focus:outline-none"
              />
              <button
                type="button"
                className="grid h-10 w-10 mr-1 place-items-center rounded-full bg-brand-500 text-white hover:bg-brand-400"
                aria-label="Subscribe"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            <div className="rounded-2xl bg-gradient-to-br from-crimson-700 to-crimson-900 p-5 ring-1 ring-white/10">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson-100">Emergency · 24 × 7</div>
              <a href={`tel:${HOSPITAL.phoneRaw}`} className="mt-1 block text-xl font-semibold text-white">
                {HOSPITAL.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} {HOSPITAL.legalName}. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <Link href="/policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-300 mb-5">{children}</div>
  );
}

function FooterLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="space-y-3 text-sm">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="text-ink-300 hover:text-white transition-colors">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
