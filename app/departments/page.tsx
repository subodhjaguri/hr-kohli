import PageHero from '@/components/PageHero';
import DepartmentCard from '@/components/DepartmentCard';
import { DEPARTMENTS } from '@/lib/data';

export const metadata = {
  title: 'Departments & Specialities',
  description: 'Explore the 10+ departments and specialities at HR Kohli Memorial Hospital, Dehradun.',
};

export default function DepartmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Specialities"
        title={<>Every speciality, <span className="text-accent-300">under one trusted roof.</span></>}
        subtitle="From orthopaedics and gynaecology to diagnostics and 24×7 emergency care, our multi-speciality team delivers focused, evidence-based treatment."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Departments' }]}
      />
      <section className="section">
        <div className="container-pad">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DEPARTMENTS.map((d, i) => (
              <DepartmentCard key={d.slug} dept={d} i={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
