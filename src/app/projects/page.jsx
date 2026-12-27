import ProjectsCarousel from '@/components/home/ProjectsCarousel';
import GisFieldMapWrapper from '@/components/projects/GisFieldMapWrapper';
import CapabilityPdfButton from '@/components/common/CapabilityPdfButton';
import { ScrollReveal } from '@/components/common/MotionPrimitives';
import { allExperiences } from '@/data/projectsData';

export const metadata = {
  title: 'Projects & Experience Portfolio',
  description: 'Explore InSocia’s impact evaluations, baseline studies, and DPRs across India.',
};

export default function ProjectsPage() {
  return (
    <>
      {/* Distinct Portfolio Hero with Spatial Footprint Metrics */}
      <section className="bg-white border-b border-neutral-200 -mt-24 pt-32 sm:pt-36 pb-14 sm:pb-16">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <ScrollReveal className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              Experience Portfolio
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink leading-[1.08]">
              Evidence From the Field Across 7 Indian States
            </h1>
            <p className="text-base sm:text-lg text-ink-soft max-w-2xl leading-relaxed">
              From coastal early-warning evaluations in Calicut to multi-state climate and livelihood studies, explore our past and ongoing engagements.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-5 grid grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-neutral-200 pt-6 lg:pt-0 lg:pl-8">
            <div>
              <div className="font-heading tabular-nums text-2xl sm:text-3xl font-bold text-ink">
                {allExperiences.length}+
              </div>
              <div className="text-xs text-ink-muted mt-1">Field Studies</div>
            </div>
            <div>
              <div className="font-heading tabular-nums text-2xl sm:text-3xl font-bold text-primary-600">
                7
              </div>
              <div className="text-xs text-ink-muted mt-1">Indian States</div>
            </div>
            <div>
              <div className="font-heading tabular-nums text-2xl sm:text-3xl font-bold text-ink">
                5,000+
              </div>
              <div className="text-xs text-ink-muted mt-1">Stakeholders</div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <ProjectsCarousel />

      {/* Interactive GIS Field-Presence Map */}
      <section className="bg-white border-b border-neutral-200">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-20">
          <ScrollReveal className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              Spatial Footprint
            </span>
            <h2 className="font-heading text-3xl font-bold text-ink mt-1">
              Interactive GIS Field-Presence Map
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <GisFieldMapWrapper />
          </ScrollReveal>
        </div>
      </section>

      {/* Complete Experiences Table */}
      <section className="bg-[#FAF8F5]">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-20">
          <ScrollReveal className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
                Complete Assignment Ledger
              </p>
              <h2 className="font-heading text-3xl font-bold text-ink">
                14+ Documented Research &amp; Evaluation Engagements
              </h2>
            </div>
            <CapabilityPdfButton variant="secondary" />
          </ScrollReveal>

          <ScrollReveal delay={0.06} className="bg-white border border-[#E5E0D8] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E0D8] bg-[#FAF8F5] text-xs font-heading tabular-nums uppercase tracking-wider text-ink-muted">
                    <th className="py-4 px-5">Assignment</th>
                    <th className="py-4 px-5">Client / Partner</th>
                    <th className="py-4 px-5">Geography</th>
                    <th className="py-4 px-5">Scope &amp; Methodology</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D8] text-sm">
                  {allExperiences.map((exp) => (
                    <tr key={exp.assignment} className="hover:bg-[#FAF8F5]/60 transition-colors">
                      <td className="py-4 px-5 font-medium text-ink">{exp.assignment}</td>
                      <td className="py-4 px-5 text-primary-700 font-medium whitespace-nowrap">{exp.client}</td>
                      <td className="py-4 px-5 text-ink-muted whitespace-nowrap">{exp.geography}</td>
                      <td className="py-4 px-5 text-ink-soft leading-relaxed">{exp.scope}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
