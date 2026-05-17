import PageHero from '@/components/PageHero';
import DoctorsExplorer from '@/components/DoctorsExplorer';

export const metadata = {
  title: 'Our Doctors',
  description: 'Meet the senior specialists at HR Kohli Memorial Hospital — orthopaedics, gynaecology, dentistry, anaesthesia and diagnostics.',
};

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Specialists"
        title={<>Meet our doctors — <span className="text-accent-300">trusted across Dehradun.</span></>}
        subtitle="A handpicked team of senior consultants with decades of combined experience, leading care across our key specialities."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Doctors' }]}
      />
      <section className="section pt-0">
        <div className="container-pad">
          <DoctorsExplorer />
        </div>
      </section>
    </>
  );
}
