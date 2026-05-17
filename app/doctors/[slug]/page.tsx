import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Award,
  CalendarRange,
  Clock,
  GraduationCap,
  Languages,
  MapPin,
  Phone,
  Stethoscope,
  CheckCircle2,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import DoctorCard from '@/components/DoctorCard';
import { DOCTORS, HOSPITAL, getDoctor } from '@/lib/data';

export async function generateStaticParams() {
  return DOCTORS.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const d = getDoctor(params.slug);
  if (!d) return { title: 'Doctor not found' };
  return {
    title: `${d.name} – ${d.title}`,
    description: `${d.name}, ${d.qualifications}. ${d.specialty} consultant at HR Kohli Memorial Hospital, Dehradun.`,
  };
}

export default function DoctorDetailPage({ params }: { params: { slug: string } }) {
  const doctor = getDoctor(params.slug);
  if (!doctor) return notFound();

  const related = DOCTORS.filter((d) => d.specialty === doctor.specialty && d.slug !== doctor.slug).slice(0, 4);
  const others = DOCTORS.filter((d) => d.slug !== doctor.slug).slice(0, 4);
  const relatedFinal = related.length ? related : others;

  return (
    <>
      <PageHero
        eyebrow={doctor.specialty}
        title={doctor.name}
        subtitle={doctor.title}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Doctors', href: '/doctors' },
          { label: doctor.name },
        ]}
      />

      <section className="section pt-0">
        <div className="container-pad">
          <div className="-mt-24 relative z-10 grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-white ring-1 ring-ink-100 shadow-lift overflow-hidden">
                <div className="aspect-[4/5] relative bg-gradient-to-br from-brand-50 to-cyan-50">
                  <img src={doctor.image} alt={doctor.name} className="absolute inset-0 h-full w-full object-cover object-top" />
                </div>
                <div className="p-6 space-y-3 text-sm">
                  <Row icon={GraduationCap} label="Qualifications" value={doctor.qualifications} />
                  <Row icon={Stethoscope} label="Speciality" value={doctor.specialty} />
                  <Row icon={Clock} label="Experience" value={doctor.experience} />
                  <Row icon={Languages} label="Languages" value={doctor.languages.join(', ')} />
                  <Row icon={MapPin} label="Location" value="HR Kohli Memorial Hospital, Dehradun" />
                  <div className="pt-3 grid grid-cols-2 gap-2">
                    <Link href={`/appointment?doctor=${doctor.slug}`} className="btn-primary !py-3 !text-xs">
                      Book Appointment
                    </Link>
                    <a href={`tel:${HOSPITAL.phoneRaw}`} className="btn-ghost !py-3 !text-xs">
                      <Phone className="h-3.5 w-3.5" /> Call
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-3xl bg-white ring-1 ring-ink-100 p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">About</div>
                <h2 className="mt-2 heading-md">Meet {doctor.name.split(' ').slice(0, 2).join(' ')}</h2>
                <p className="mt-4 text-ink-700 leading-relaxed">{doctor.bio}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="rounded-3xl bg-white ring-1 ring-ink-100 p-7">
                  <div className="flex items-center gap-2 text-brand-700">
                    <Award className="h-5 w-5" />
                    <div className="text-xs font-semibold uppercase tracking-[0.22em]">Areas of expertise</div>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-ink-700">
                    {doctor.expertise.map((e) => (
                      <li key={e} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-accent-500 mt-0.5 shrink-0" />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl bg-white ring-1 ring-ink-100 p-7">
                  <div className="flex items-center gap-2 text-brand-700">
                    <CalendarRange className="h-5 w-5" />
                    <div className="text-xs font-semibold uppercase tracking-[0.22em]">Consultation timings</div>
                  </div>
                  <div className="mt-4 divide-y divide-ink-100">
                    {doctor.schedule.map((s) => (
                      <div key={s.day} className="flex items-center justify-between py-3 text-sm">
                        <span className="font-medium text-ink-900">{s.day}</span>
                        <span className="text-ink-500">{s.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white ring-1 ring-ink-100 p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Experience Timeline</div>
                <h3 className="mt-2 heading-md">Journey & milestones</h3>
                <ol className="mt-6 relative border-l-2 border-brand-100 pl-6 space-y-6">
                  {doctor.timeline.map((t) => (
                    <li key={t.year + t.milestone} className="relative">
                      <span className="absolute -left-[31px] grid h-5 w-5 place-items-center rounded-full bg-brand-700 text-white text-[10px] font-bold ring-4 ring-white">
                        ◆
                      </span>
                      <div className="text-xs font-semibold uppercase tracking-wider text-brand-700">{t.year}</div>
                      <div className="text-sm text-ink-900 mt-0.5">{t.milestone}</div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-3xl bg-gradient-to-br from-brand-800 to-brand-900 text-white p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-200">Ready to book?</div>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold">
                  Schedule a consultation with {doctor.name.split(' ').slice(0, 2).join(' ')}.
                </h3>
                <p className="mt-3 text-white/75 text-sm">
                  Choose a date & time that suits you — confirmation comes via SMS and WhatsApp.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link href={`/appointment?doctor=${doctor.slug}`} className="btn-primary !bg-white !text-brand-800 hover:!bg-brand-50">
                    Book Appointment
                  </Link>
                  <a href={`tel:${HOSPITAL.phoneRaw}`} className="btn-ghost !bg-white/10 !text-white !ring-white/25 hover:!bg-white/15">
                    <Phone className="h-4 w-4" /> {HOSPITAL.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <div className="flex items-center justify-between">
              <h3 className="heading-md">Related specialists</h3>
              <Link href="/doctors" className="text-sm font-semibold text-brand-700 hover:text-brand-800">View all →</Link>
            </div>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedFinal.map((d, i) => (
                <DoctorCard key={d.slug} doctor={d} i={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Row({ icon: Ic, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-700 shrink-0">
        <Ic className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">{label}</div>
        <div className="text-sm text-ink-900 truncate">{value}</div>
      </div>
    </div>
  );
}
