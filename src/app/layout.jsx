import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';
import PageTransition from '@/components/layout/PageTransition';
import Preloader from '@/components/layout/Preloader';
import CookieConsent from '@/components/layout/CookieConsent';
import FloatingBackToTop from '@/components/layout/FloatingBackToTop';
import { ScrollProgressBar } from '@/components/common/MotionPrimitives';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://www.insocia.in'),
  title: {
    default: 'InSocia Development Consultancy | Evidence-Based Social Policy & Impact',
    template: '%s | InSocia Development Consultancy',
  },
  description:
    'InSocia Development Consultancy LLP partners with governments, NGOs, CSR foundations, and international development agencies to design evidence-based solutions for sustainable social development across India.',
  keywords: [
    'InSocia',
    'InSocia Development Consultancy',
    'Social Impact Assessment India',
    'NGO Capacity Building',
    'NPower NGO Empowerment',
    'DPR Development India',
    'CSR Impact Evaluation',
    'GIS Social Policy',
    'Monitoring and Evaluation India',
    'Kozhikode Social Consultancy',
  ],
  authors: [{ name: 'InSocia Development Consultancy LLP' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.insocia.in',
    siteName: 'InSocia Development Consultancy',
    title: 'InSocia Development Consultancy | Evidence-Based Social Policy & Impact',
    description:
      'Advancing equitable social policies through research, innovation, and action across 7 Indian states.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InSocia Development Consultancy',
    description:
      'Advancing equitable social policies through research, innovation, and action.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon/favicon.ico',
    apple: '/favicon/apple-touch-icon.png',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'InSocia Development Consultancy LLP',
  url: 'https://www.insocia.in',
  email: 'info@insocia.in',
  description:
    'Evidence-based social policy research, impact evaluations, GIS data operations, DPR development, and NGO capacity building across India.',
  address: [
    {
      '@type': 'PostalAddress',
      addressLocality: 'Kozhikode',
      addressRegion: 'Kerala',
      addressCountry: 'IN',
    },
    {
      '@type': 'PostalAddress',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
  ],
  areaServed: 'India',
  knowsAbout: [
    'Social Impact Assessment',
    'Baseline, Midline and Endline Studies',
    'Detailed Project Report (DPR) Development',
    'Geographic Information System (GIS)',
    'NGO Capacity Building',
    'ESG and Sustainability Reporting',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#171717]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Preloader />
        <ScrollProgressBar />
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </SmoothScroll>
        <FloatingBackToTop />
        <CookieConsent />
      </body>
    </html>
  );
}
