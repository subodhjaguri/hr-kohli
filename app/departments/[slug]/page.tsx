import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, Cpu, HeartPulse, Phone, Stethoscope } from 'lucide-react';
import PageHero from '@/components/PageHero';
import DoctorCard from '@/components/DoctorCard';
import Accordion from '@/components/Accordion';
import Icon from '@/components/Icon';
import { DEPARTMENTS, HOSPITAL, getDepartment, getDoctorsByDept } from '@/lib/data';

export async function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const d = getDepartment(params.slug);
  if (!d) return { title: 'Department not found' };
  return { title: d.name, description: d.short };
}

export default function DepartmentDetailPage({ params }: { params: { slug: string } }) {
  const dept = getDepartment(params.slug);
  if (!dept) return notFound();
  const doctors = getDoctorsByDept(dept.slug);
  const related = DEPARTMENTS.filter((d) => d.slug !== dept.slug).slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow={dept.short}
        title={dept.name}
        subtitle={dept.description}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Departments', href: '/departments' },
          { label: dept.name },
        ]}
      />

      <section className="section pt-0">
        <div className="container-pad">
          <div className="-mt-20 relative z-10 rounded-3xl bg-white ring-1 ring-ink-100 shadow-lift p-6 sm:p-8 grid sm:grid-cols-4 gap-4">
            <div className="sm:col-span-1">
              <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${dept.accent} text-white shadow-soft`}>
                <Icon name={dept.icon} className="h-7 w-7" />
              </div>
              <div className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Speciality</div>
              <div className="text-base font-semibold text-ink-900">{dept.name}</div>
            </div>
            <Stat icon={Stethoscope} label="Specialists" value={`${doctors.length}+ doctors`} />
            <Stat icon={HeartPulse} label="Care window" value="OPD + 24×7 emergency" />
            <Stat icon={Cpu} label="Technology" value={`${dept.technology.length} systems`} />
          </div>

          <div className="mt-14 grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-3xl bg-white ring-1 ring-ink-100 p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Treatments we offer</div>
                <h2 className="mt-2 heading-md">Conditions & procedures</h2>
                <div className="mt-6 grid sm:grid-cols-2 gap-3">
                  {dept.treatments.map((t) => (
                    <div key={t} className="flex items-start gap-3 rounded-2xl bg-brand-50/50 ring-1 ring-brand-100 p-4">
                      <CheckCircle2 className="h-4 w-4 text-brand-700 mt-0.5 shrink-0" />
                      <span className="text-sm text-ink-900">{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-white ring-1 ring-ink-100 p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Technology & infrastructure</div>
                <h2 className="mt-2 heading-md">Equipment that supports outcomes</h2>
                <div className="mt-6 grid sm:grid-cols-2 gap-3">
                  {dept.technology.map((t) => (
                    <div key={t} className="rounded-2xl bg-ink-50 p-4">
                      <div className="text-sm font-semibold text-ink-900">{t}</div>
                    </div>
                  ))}
                </div>
              </div>

              {doctors.length > 0 && (
                <div className="rounded-3xl bg-white ring-1 ring-ink-100 p-7">
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Specialists</div>
                      <h2 className="mt-2 heading-md">Meet our {dept.name} team</h2>
                    </div>
                    <Link href="/doctors" className="text-sm font-semibold text-brand-700 hover:text-brand-800">All doctors →</Link>
                  </div>
                  <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {doctors.map((d, i) => (
                      <DoctorCard key={d.slug} doctor={d} i={i} />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">FAQs</div>
                <h2 className="mt-2 heading-md mb-6">Common questions</h2>
                <Accordion items={dept.faqs} />
              </div>
            </div>

            <aside className="lg:col-span-1 space-y-5 lg:sticky lg:top-28 self-start">
              <div className="rounded-3xl bg-gradient-to-br from-brand-800 to-brand-950 text-white p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-200">Book a consultation</div>
                <div className="mt-2 font-display text-2xl">
                  Talk to a {dept.name.toLowerCase()} specialist.
                </div>
                <div className="mt-5 grid gap-2.5">
                  <Link href={`/appointment?dept=${dept.slug}`} className="btn-primary !bg-white !text-brand-800 hover:!bg-brand-50">
                    Book Appointment
                  </Link>
                  <a href={`tel:${HOSPITAL.phoneRaw}`} className="btn-ghost !bg-white/10 !text-white !ring-white/25 hover:!bg-white/15">
                    <Phone className="h-4 w-4" /> {HOSPITAL.phone}
                  </a>
                </div>
                <div className="mt-5 text-xs text-white/70 border-t border-white/10 pt-4">
                  Walk-ins welcome during OPD hours · 24×7 emergency
                </div>
              </div>

              <div className="rounded-3xl bg-white ring-1 ring-ink-100 p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Related departments</div>
                <div className="mt-4 space-y-2">
                  {related.map((r) => (
                    <Link key={r.slug} href={`/departments/${r.slug}`} className="group flex items-center justify-between rounded-2xl p-3 hover:bg-brand-50/50">
                      <div className="flex items-center gap-3">
                        <span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${r.accent} text-white text-xs font-bold`}>
                          {r.name.charAt(0)}
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{r.name}</div>
                          <div className="text-xs text-ink-500">{r.short}</div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-ink-400 group-hover:text-brand-700" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ icon: Ic, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-ink-50 p-4">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand-700 shadow-soft">
        <Ic className="h-5 w-5" />
      </span>
      <div>
        <div className="text-[10.5px] font-semibold uppercase tracking-wider text-ink-500">{label}</div>
        <div className="text-sm font-semibold text-ink-900">{value}</div>
      </div>
    </div>
  );
}
