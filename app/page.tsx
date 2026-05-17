import Hero from '@/components/home/Hero';
import StatsBand from '@/components/home/StatsBand';
import QuickFacts from '@/components/home/QuickFacts';
import DepartmentsGrid from '@/components/home/DepartmentsGrid';
import DoctorsRail from '@/components/home/DoctorsRail';
import WhyUs from '@/components/home/WhyUs';
import InsurancePanels from '@/components/home/InsurancePanels';
import Testimonials from '@/components/home/Testimonials';
import BookingPreview from '@/components/home/BookingPreview';
import BlogPreview from '@/components/home/BlogPreview';
import CTABand from '@/components/home/CTABand';

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <QuickFacts />
      <DepartmentsGrid />
      <DoctorsRail />
      <WhyUs />
      <InsurancePanels />
      <Testimonials />
      <BookingPreview />
      <BlogPreview />
      <CTABand />
    </>
  );
}
