import Link from 'next/link';
import { ParallaxMedia, ScrollReveal } from '@/components/common/MotionPrimitives';
import SmoothImage from '@/components/common/SmoothImage';
import { ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Careers & Fellowships',
  description: 'Join InSocia Development Consultancy — an equal opportunity employer committed to diversity and social impact.',
};

const benefits = [
  'Opportunity to work on impactful projects across diverse Indian contexts',
  'Collaborative, research-driven work environment',
  'Professional development and continuous field-method learning',
  'Flexible work arrangements that respect work-life balance',
  'Competitive compensation and benefits',
  'Network of development practitioners and premier academic mentors',
];

export default function CareersPage() {
  return (
    <>
      {/* Distinct Careers Hero with Wide Panoramic Field Banner */}
      <section className="bg-white border-b border-neutral-200 -mt-24 pt-32 sm:pt-36 pb-12 sm:pb-16">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 space-y-10">
          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                Careers &amp; Fellowships
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink leading-[1.08]">
                Build Evidence-Based Social Change With Us
              </h1>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-ink-soft leading-relaxed">
              Join a multidisciplinary team of social scientists, field researchers, GIS analysts, and policy advisors working across India.
            </p>
          </ScrollReveal>

          <ParallaxMedia className="w-full h-52 sm:h-72 lg:h-80 rounded-2xl border border-neutral-200 bg-neutral-100">
            <SmoothImage
              src="/images/focus-areas/education-and-skills-development.webp"
              alt="InSocia field research and community engagement team"
              className="w-full h-full object-cover scale-110"
            />
          </ParallaxMedia>
        </div>
      </section>

      <section className="bg-white border-b border-neutral-200">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-20 space-y-14">
          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 border-l-4 border-primary-500 pl-6 py-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
                Equal Opportunity &amp; Diversity Statement
              </p>
              <p className="text-lg sm:text-xl font-heading font-semibold text-ink leading-relaxed">
                InSocia is an equal opportunity provider, and values a high degree of diversity across its team with encouragement for individuals from marginalised communities including Females, Dalits, Muslims, Adivasi and other communities.
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-neutral-200 lg:pl-8 grid grid-cols-2 gap-6 text-sm">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-1">
                  Locations
                </div>
                <div className="font-heading font-semibold text-ink">Bangalore &amp; Kozhikode</div>
                <div className="text-xs text-ink-soft mt-0.5">+ Pan-India Field Sites</div>
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-1">
                  Intake
                </div>
                <div className="font-heading font-semibold text-ink">Year-Round</div>
                <div className="text-xs text-ink-soft mt-0.5">Fellowships &amp; Roles</div>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6 border-t border-neutral-200 items-start">
            <ScrollReveal className="lg:col-span-6 space-y-5">
              <h2 className="font-heading text-3xl font-bold text-ink">
                Why Join InSocia
              </h2>
              <p className="text-base text-ink-soft leading-relaxed">
                At InSocia, you will work directly with communities, government departments, and global development organizations—turning grassroots realities into actionable policy.
              </p>
              <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
                {benefits.map((b) => (
                  <li key={b} className="py-3 text-sm text-ink-soft flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="lg:col-span-6 lg:sticky lg:top-28 space-y-8 lg:border-l lg:border-neutral-200 lg:pl-10">
              <div>
                <h3 className="font-heading text-2xl font-bold text-ink mb-2">
                  Fellowship &amp; Internship Programs
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed mb-3">
                  We offer structured research fellowships and field enumeration internships for students and early-career social scientists from partner universities and beyond.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
                >
                  <span>Apply or Inquire via Contact</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="pt-8 border-t border-neutral-200">
                <h3 className="font-heading text-2xl font-bold text-ink mb-2">
                  Open Applications &amp; Field Researchers
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed">
                  We welcome applications year-round from multilingual field researchers, M&amp;E specialists, and GIS analysts. Send your CV to{' '}
                  <a href="mailto:info@insocia.in" className="text-primary-600 font-medium underline">
                    info@insocia.in
                  </a>
                  .
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
