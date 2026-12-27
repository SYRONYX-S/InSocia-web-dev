import { universities } from '@/data/siteContent';
import { ParallaxMedia, ScrollReveal } from '@/components/common/MotionPrimitives';
import HavenFrameworkBlock from '@/components/common/HavenFrameworkBlock';
import SmoothImage from '@/components/common/SmoothImage';
import CoreValuesShowcase from '@/components/about/CoreValuesShowcase';

export const metadata = {
  title: 'About Us',
  description: 'Our story, vision, mission, values, and multidisciplinary research team at InSocia.',
};

const teamGroups = [
  {
    title: 'Leadership Team',
    description: 'Policy strategists, research directors, and program leads guiding InSocia’s institutional vision.',
  },
  {
    title: 'Advisory Board',
    description: 'Senior academics, social auditors, and development practitioners advising on methodology and governance.',
  },
  {
    title: 'Research Associates & Project Managers',
    description: 'Multilingual field researchers, GIS analysts, and project coordinators operating across 7 Indian states.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Distinct Editorial Masthead with Chapter Jump Index */}
      <section className="bg-[#FAF9F7] border-b border-neutral-200 -mt-24 pt-32 sm:pt-36 pb-14 sm:pb-18 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-primary-500/[0.05] blur-3xl"
        />
        <div className="relative w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <ScrollReveal className="lg:col-span-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              About InSocia
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl xl:text-[3.25rem] font-bold text-ink leading-[1.08] tracking-tight">
              Bridging Academic Rigor and Grassroots Implementation
            </h1>
            <p className="text-base sm:text-lg text-ink-soft max-w-2xl leading-relaxed">
              The Institute for Social Impact and Assessment (InSocia) connects primary field evidence with actionable policy across India.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-4 border-t border-neutral-300/80 pt-5 space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
              Inside This Profile
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-ink">
              <a href="#our-story" className="hover:text-primary-600 transition-colors">01 / Our Story</a>
              <a href="#core-values" className="hover:text-primary-600 transition-colors">02 / Core Values</a>
              <a href="#haven-framework" className="hover:text-primary-600 transition-colors">03 / HAVEN Model</a>
              <a href="#our-team" className="hover:text-primary-600 transition-colors">04 / Pedigree &amp; Team</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Chapter 1: Our Story — Clean 2-Column Editorial Narrative + Full-Height Parallax Photo */}
      <section id="our-story" className="bg-white border-b border-neutral-200">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <ScrollReveal className="lg:col-span-6 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                01 / Our Story
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink leading-snug">
                Ensuring social policies truly serve the communities they are built for.
              </h2>
              <p className="text-base text-ink-soft leading-relaxed">
                Founded by a team of policy experts, researchers, and social impact specialists, InSocia emerged from the recognition that equitable development requires both rigorous evidence and practical innovation.
              </p>
              <p className="text-base text-ink-soft leading-relaxed">
                At the core of InSocia is our committed team of social science practitioners and researchers from premier universities across India and abroad—working seamlessly from remote field sites to the policy desk.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-neutral-200">
                <div className="border-l-2 border-primary-500 pl-4">
                  <div className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-1">
                    Vision
                  </div>
                  <p className="text-sm text-ink leading-relaxed">
                    Evidence-based social policies creating equitable opportunities for all communities to thrive.
                  </p>
                </div>
                <div className="border-l-2 border-ink pl-4">
                  <div className="text-xs font-semibold uppercase tracking-widest text-ink-muted mb-1">
                    Mission
                  </div>
                  <p className="text-sm text-ink leading-relaxed">
                    Transforming development through collaborative research, policy design, and impact-focused execution.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-6">
              <ParallaxMedia className="w-full h-[380px] sm:h-[460px] rounded-2xl border border-neutral-200 bg-neutral-200">
                <SmoothImage
                  src="/images/focus-areas/gender-equality-and-inclusion.webp"
                  alt="Community consultations and participatory research"
                  className="w-full h-full object-cover scale-110"
                />
              </ParallaxMedia>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2: Core Values — Interactive Editorial Principle Showcase */}
      <section id="core-values" className="bg-[#FAF9F7] border-b border-neutral-200 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-primary-500/[0.04] blur-3xl"
        />
        <div className="relative w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                02 / Core Values
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink leading-tight">
                Five Principles Guiding Every Engagement
              </h2>
            </div>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed max-w-md">
              From participatory field protocols to adaptive systems learning, these principles anchor how we work with governments, NGOs, and communities.
            </p>
          </div>

          <CoreValuesShowcase />
        </div>
      </section>

      {/* Chapter 3: Operational Compass — HAVEN Framework */}
      <section id="haven-framework" className="bg-subtle-grid border-b border-neutral-200">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ScrollReveal className="lg:col-span-7 lg:order-1 order-2">
              <HavenFrameworkBlock />
            </ScrollReveal>
            <ScrollReveal className="lg:col-span-5 lg:order-2 order-1 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                03 / Methodology
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink leading-tight">
                How We Design &amp; Evaluate Impact
              </h2>
              <p className="text-base text-ink-soft leading-relaxed">
                Every study, Detailed Project Report, and capacity-building program at InSocia is structured around the five pillars of the HAVEN Framework—ensuring solutions outlast the engagement.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Chapter 4: Academic Pedigree (Real University Logos) + Team Structure */}
      <section id="our-team" className="bg-white">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24 space-y-16">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                  04 / Academic Pedigree
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink mt-1">
                  Where Our Team Comes From
                </h2>
              </div>
              <p className="text-sm sm:text-base text-ink-soft max-w-md">
                Researchers, analysts, and project managers trained at premier institutions across India and abroad.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {universities.map((u) => (
                <div
                  key={u.name}
                  className="p-5 rounded-xl border border-neutral-200 bg-[#FAF9F7]/50 hover:bg-white hover:border-neutral-300 hover:shadow-sm transition-all flex flex-col items-center text-center justify-between gap-4"
                >
                  <div className="h-14 flex items-center justify-center">
                    <img
                      src={u.logo}
                      alt={u.full}
                      className="max-h-12 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-ink">{u.name}</div>
                    <div className="text-xs text-ink-muted leading-snug mt-0.5">{u.full}</div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="pt-12 border-t border-neutral-200 grid grid-cols-1 md:grid-cols-3 gap-10">
            {teamGroups.map((grp) => (
              <div key={grp.title} className="border-l-2 border-primary-500 pl-5">
                <h3 className="font-heading text-xl font-bold text-ink mb-2">{grp.title}</h3>
                <p className="text-sm text-ink-soft leading-relaxed">{grp.description}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
