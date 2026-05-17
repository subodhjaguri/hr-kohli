import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EmergencyStrip from '@/components/EmergencyStrip';
import FloatingCTAs from '@/components/FloatingCTAs';
import MobileStickyCTA from '@/components/MobileStickyCTA';
import { HOSPITAL } from '@/lib/data';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: `${HOSPITAL.name} — Multi-speciality hospital in Dehradun`,
    template: `%s · ${HOSPITAL.name}`,
  },
  description:
    'A trusted multi-speciality hospital in Dehradun for orthopaedics, gynaecology, dentistry, diagnostics and 24×7 emergency care. Book an appointment online.',
  keywords: [
    'hospital in Dehradun',
    'orthopaedic surgeon Dehradun',
    'knee replacement Dehradun',
    'gynaecologist Dehradun',
    'HR Kohli Hospital',
    'Hari Ram Kohli Memorial Hospital',
  ],
  openGraph: {
    title: `${HOSPITAL.name} — Multi-speciality hospital in Dehradun`,
    description:
      'Trusted multi-speciality hospital in Dehradun. Orthopaedics, gynaecology, dentistry, diagnostics & 24×7 emergency.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-white text-ink-900 antialiased">
        <EmergencyStrip />
        <Navbar />
        <main className="pb-[5.5rem] lg:pb-0">{children}</main>
        <Footer />
        <FloatingCTAs />
        <MobileStickyCTA />
      </body>
    </html>
  );
}
