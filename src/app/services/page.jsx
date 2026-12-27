import Link from 'next/link';
import ServicesSection from '@/components/home/ServicesSection';
import MeAssessmentTool from '@/components/services/MeAssessmentTool';
import CapabilityPdfButton from '@/components/common/CapabilityPdfButton';
import { ScrollReveal } from '@/components/common/MotionPrimitives';
import { ngoIncubationServices } from '@/data/servicesData';
import { ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Services & NPower NGO Capacity Building',
  description: 'Data-centric research, GIS & data operations, knowledge sharing, tech-enabled platforms, and NPower NGO capacity building.',
};

export default function ServicesPage() {
  return (
    <>
      {/* Distinct Services Hero with 4-Pillar Lifecycle Strip */}
      <section className="bg-[#F7F6F3] border-b border-neutral-200 -mt-24 pt-32 sm:pt-36 pb-12 sm:pb-14">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 space-y-10">
          <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                Our Services
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink leading-[1.08]">
                Evidence-First Advisory, Field Operations &amp; Digital Systems
              </h1>
            </div>
            <p className="lg:col-span-4 text-sm sm:text-base text-ink-soft leading-relaxed">
              We partner with governments, multilateral agencies, CSR foundations, and NGOs across the full program lifecycle—from baseline diagnostics to tech-enabled monitoring.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-neutral-300/80">
            {[
              { num: '01', label: 'Research & M&E', href: '#services-overview' },
              { num: '02', label: 'GIS & Data Operations', href: '#services-overview' },
              { num: '03', label: 'NPower™ NGO Incubation', href: '#ngo-capacity' },
              { num: '04', label: 'M&E Readiness Diagnostic', href: '#me-assessment' },
            ].map((item) => (
              <a
                key={item.num}
                href={item.href}
                className="group flex items-baseline gap-2.5 text-xs sm:text-sm font-medium text-ink hover:text-primary-600 transition-colors"
              >
                <span className="font-heading tabular-nums text-xs font-bold text-primary-600">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <ServicesSection showNpowerBanner={false} />

      {/* NPower / NGO Capacity Building — Balanced Header + Airy 2-Column Ledger */}
      <section id="ngo-capacity" className="bg-[#F7F6F3] border-b border-neutral-200">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24 space-y-14">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                NPower — NGO Empowerment Initiative
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink">
                NGO Capacity Building &amp; Incubation
              </h2>
              <p className="text-base text-ink-soft leading-relaxed">
                We nurture early-stage and growing social impact organizations through structured institutional strengthening—helping grassroots teams become CSR-ready, compliant, and evidence-driven.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <CapabilityPdfButton variant="primary" />
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-neutral-300 bg-white text-sm font-semibold text-ink hover:border-ink transition-colors"
              >
                <span>Inquire About NPower</span>
                <ArrowUpRight className="w-4 h-4 text-primary-500" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="grid grid-cols-1 md:grid-cols-2 border-y border-neutral-300 divide-y md:divide-y-0 md:divide-x divide-neutral-300">
            <ul className="divide-y divide-neutral-200 md:pr-8">
              {ngoIncubationServices.slice(0, 5).map((service, idx) => (
                <li key={service} className="py-4 flex items-start gap-4 text-sm sm:text-base text-ink-soft">
                  <span className="font-heading tabular-nums text-xs font-bold text-primary-600 pt-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <ul className="divide-y divide-neutral-200 md:pl-8">
              {ngoIncubationServices.slice(5).map((service, idx) => (
                <li key={service} className="py-4 flex items-start gap-4 text-sm sm:text-base text-ink-soft">
                  <span className="font-heading tabular-nums text-xs font-bold text-primary-600 pt-1">
                    {String(idx + 6).padStart(2, '0')}
                  </span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <MeAssessmentTool />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
