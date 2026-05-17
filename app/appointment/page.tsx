import PageHero from '@/components/PageHero';
import AppointmentFlow from '@/components/AppointmentFlow';

export const metadata = {
  title: 'Book an Appointment',
  description: 'Book an online appointment at HR Kohli Memorial Hospital, Dehradun in 4 simple steps.',
};

export default function AppointmentPage({ searchParams }: { searchParams: { dept?: string; doctor?: string } }) {
  return (
    <>
      <PageHero
        eyebrow="Online Booking"
        title={<>Book an appointment in <span className="text-accent-300">under a minute.</span></>}
        subtitle="Choose a department, pick a doctor and a time — we’ll confirm via SMS and WhatsApp."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Appointment' }]}
      />
      <section className="section pt-0">
        <div className="container-pad -mt-16 relative z-10">
          <AppointmentFlow initialDept={searchParams.dept} initialDoctor={searchParams.doctor} />
        </div>
      </section>
    </>
  );
}
