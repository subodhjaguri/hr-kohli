import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import DepartmentCard from '../DepartmentCard';
import { DEPARTMENTS } from '@/lib/data';

export default function DepartmentsGrid() {
  return (
    <section className="section bg-ink-50/60">
      <div className="container-pad">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Departments"
            title={<>Every speciality, <span className="gradient-text">under one roof.</span></>}
            subtitle="From routine consultations to advanced surgical procedures, our multi-speciality team works together to give you focused, evidence-based care."
          />
          <Link href="/departments" className="btn-ghost">
            View all departments <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-9 sm:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
          {DEPARTMENTS.slice(0, 9).map((d, i) => (
            <DepartmentCard key={d.slug} dept={d} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
