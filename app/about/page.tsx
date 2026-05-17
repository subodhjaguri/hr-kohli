import Link from 'next/link';
import { Award, Building2, HeartHandshake, Sparkles, Target, Eye, CheckCircle2 } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import { DOCTORS } from '@/lib/data';

export const metadata = {
  title: 'About Us',
  description: 'Learn about HR Kohli Memorial Hospital — our story, mission, leadership and infrastructure.',
};

const TIMELINE = [
  { year: '1995', title: 'Founded by Dr. Harish Kohli', body: 'A small orthopaedic centre in Dehradun, built on a simple promise — ethical, accessible care.' },
  { year: '2002', title: 'Maternity & women’s health', body: 'Obstetrics & gynaecology added under Dr. Vinita Kohli — bringing comprehensive maternal care to families.' },
  { year: '2012', title: 'Modernisation of OTs', body: 'New modular operation theatres, fluoroscopy and a strict infection-control programme.' },
  { year: '2018', title: 'Arthroscopy & sports medicine', body: 'A new generation joins the leadership — arthroscopy, ACL reconstruction and sports medicine launched.' },
  { year: '2024', title: 'Digital-first patient journey', body: 'Online appointments, WhatsApp consultations and digital reports go live.' },
];

const GALLERY = [
  'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=1200&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=80&auto=format&fit=crop',
];

const LEADERSHIP = ['dr-harish-kohli', 'dr-vinita-kohli', 'dr-tushar-kohli', 'dr-surabhi-agrawal-kohli'];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Three decades of caring for <span className="text-accent-300">Dehradun.</span></>}
        subtitle="A family-led, multi-speciality hospital known for ethical practice, modern infrastructure and a calm, patient-first approach."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      <section className="section">
        <div className="container-pad grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading eyebrow="Our Story" title={<>Built on trust. <span className="gradient-text">Run by family.</span></>} />
            <div className="mt-6 space-y-4 text-ink-700 leading-relaxed">
              <p>
                Hari Ram Kohli Memorial Hospital was founded in 1995 by Dr. Harish Kohli — a gold-medalist orthopaedic surgeon who wanted to bring honest, accessible specialist care to the people of Dehradun and surrounding Uttarakhand.
              </p>
              <p>
                Over three decades, the hospital has grown from a single-speciality clinic into a trusted multi-speciality centre. Today, a second generation of doctors continues the same mission — clearer communication, modern techniques and a calm, dignified experience for every patient.
              </p>
              <p>
                We are deliberately not the biggest hospital in town. We are the one your family doctor recommends when they need someone they trust.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              {[
                { v: '30+', l: 'Years of care' },
                { v: '50k+', l: 'Patients' },
                { v: '15+', l: 'Insurers' },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-ink-50 p-4">
                  <div className="font-display text-2xl font-semibold gradient-text">{s.v}</div>
                  <div className="text-xs text-ink-500 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden ring-1 ring-ink-100">
              <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80&auto=format&fit=crop" alt="" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden sm:block rounded-3xl bg-white ring-1 ring-ink-100 shadow-lift p-5 max-w-xs">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-700 text-white shadow-soft">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-brand-700">Recognised since 1995</div>
                  <div className="text-sm text-ink-900 font-semibold">Family-led, ethics-first care.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-ink-50/60">
        <div className="container-pad grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white ring-1 ring-ink-100 p-8 card-hover">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 text-white shadow-soft">
              <Target className="h-5 w-5" />
            </span>
            <div className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Our Mission</div>
            <h3 className="mt-2 heading-md">Make quality, ethical care accessible.</h3>
            <p className="mt-4 text-ink-500 leading-relaxed">
              Deliver evidence-based treatment with transparent communication, respectful nursing and modern infrastructure — so families never have to compromise on healthcare.
            </p>
          </div>
          <div className="rounded-3xl bg-white ring-1 ring-ink-100 p-8 card-hover">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent-500 to-emerald-500 text-white shadow-soft">
              <Eye className="h-5 w-5" />
            </span>
            <div className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Our Vision</div>
            <h3 className="mt-2 heading-md">A model multi-speciality hospital for Uttarakhand.</h3>
            <p className="mt-4 text-ink-500 leading-relaxed">
              Build a hospital where modern medicine meets human warmth — where patients are heard, doctors are respected and outcomes are honest.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-pad">
          <SectionHeading
            eyebrow="Infrastructure"
            title={<>Modern facilities, <span className="gradient-text">designed around the patient.</span></>}
            subtitle="Clean, well-lit and quietly modern — our infrastructure supports both clinical excellence and a calm patient experience."
            align="center"
          />
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {GALLERY.map((g, i) => (
              <div key={i} className={`relative overflow-hidden rounded-3xl ring-1 ring-ink-100 ${i % 5 === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-[4/3]'}`}>
                <img src={g} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ink-50/60">
        <div className="container-pad">
          <SectionHeading
            eyebrow="Timeline"
            title={<>A short history of <span className="gradient-text">our hospital.</span></>}
            subtitle="From a single-speciality centre to a trusted multi-speciality hospital."
          />
          <ol className="mt-12 relative border-l-2 border-brand-200 ml-3 space-y-10">
            {TIMELINE.map((t) => (
              <li key={t.year} className="relative pl-10">
                <span className="absolute -left-[14px] top-1 grid h-6 w-6 place-items-center rounded-full bg-brand-700 text-white text-[10px] font-bold ring-4 ring-ink-50">
                  ●
                </span>
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-700">{t.year}</div>
                <div className="mt-1 text-lg font-semibold text-ink-900">{t.title}</div>
                <p className="mt-2 text-sm text-ink-500 leading-relaxed max-w-2xl">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-pad">
          <SectionHeading
            eyebrow="Leadership"
            title={<>The people who lead <span className="gradient-text">our work.</span></>}
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LEADERSHIP.map((slug) => {
              const d = DOCTORS.find((x) => x.slug === slug)!;
              return (
                <Link key={slug} href={`/doctors/${slug}`} className="group rounded-3xl bg-white ring-1 ring-ink-100 overflow-hidden card-hover block">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={d.image} alt={d.name} className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{d.name}</div>
                    <div className="text-xs text-ink-500 mt-0.5">{d.title}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-ink-50/60">
        <div className="container-pad">
          <SectionHeading
            eyebrow="Certifications & Recognition"
            title={<>Accountable to <span className="gradient-text">standards.</span></>}
            subtitle="We hold ourselves to clear clinical and operational standards."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: HeartHandshake, t: 'Ethical practice', s: 'Transparent pricing & informed consent at every step.' },
              { icon: Sparkles, t: 'Infection control', s: 'Routine OT audits, fumigation and sterilisation protocols.' },
              { icon: Building2, t: 'Modular OTs', s: 'HEPA-filtered, modern operating environments.' },
              { icon: CheckCircle2, t: 'Empanelled', s: '15+ insurers, TPAs and government schemes supported.' },
            ].map(({ icon: Ic, t, s }) => (
              <div key={t} className="rounded-3xl bg-white ring-1 ring-ink-100 p-6 card-hover">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700"><Ic className="h-5 w-5" /></span>
                <div className="mt-4 text-base font-semibold text-ink-900">{t}</div>
                <div className="mt-1.5 text-sm text-ink-500 leading-relaxed">{s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
