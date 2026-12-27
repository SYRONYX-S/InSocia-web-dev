import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { whyInSociaPillars, universities } from '@/data/siteContent';
import { ScrollReveal } from '@/components/common/MotionPrimitives';
import HavenFrameworkBlock from '@/components/common/HavenFrameworkBlock';

export default function WhyInSociaSection() {
  return (
    <section className="bg-white border-b border-neutral-200">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-8">
            <ScrollReveal>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                Why InSocia
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink mt-1 mb-4">
                Multilingual Grassroots Fluency Meets Academic Rigor
              </h2>
              <p className="text-base text-ink-soft leading-relaxed">
                At the core of InSocia is our committed team of social science practitioners and researchers from premier universities across India and abroad—working seamlessly from remote field sites to the policy desk.
              </p>
            </ScrollReveal>

            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
              {whyInSociaPillars.map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 0.05} className="py-5 flex items-start gap-4">
                  <span className="font-heading tabular-nums text-xs text-primary-600 font-semibold pt-1">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-ink mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-soft leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
                  Where Our Researchers Come From
                </span>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700"
                >
                  <span>About Our Team</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <p className="text-sm text-ink-soft leading-relaxed">
                {universities.map((u) => u.name).join(' · ')}
              </p>
            </ScrollReveal>
          </div>

          {/* Sticky Right Column: Architectural HAVEN Framework Block */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <ScrollReveal>
              <HavenFrameworkBlock />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
