import Link from 'next/link';
import CertificateVerifier from '@/components/resources/CertificateVerifier';
import IndiaStateCompare from '@/components/resources/IndiaStateCompare';
import PolicyTracker from '@/components/resources/PolicyTracker';
import { ScrollReveal } from '@/components/common/MotionPrimitives';
import { blogArticles } from '@/data/blogsData';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Resources, Blogs & Certificate Verification',
  description: 'Knowledge Hub, field research briefs, policy blogs, and InSocia’s Certificate Verification Portal.',
};

export default function ResourcesPage() {
  return (
    <>
      {/* Distinct Knowledge Hub Hero with Quick Portal Directory */}
      <section className="bg-subtle-grid border-b border-neutral-200 -mt-24 pt-32 sm:pt-36 pb-14 sm:pb-16">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <ScrollReveal className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              Knowledge Hub &amp; Portals
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink leading-[1.08]">
              Research Briefs, Field Insights &amp; Verification
            </h1>
            <p className="text-base sm:text-lg text-ink-soft max-w-2xl leading-relaxed">
              Explore InSocia’s publications on coastal resilience, plantation worker welfare, India’s Social Stock Exchange, FCRA 2026 compliance, and EIA.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-5 divide-y divide-neutral-300/70 border-y border-neutral-300/70 text-xs sm:text-sm">
            {[
              { label: 'Research Briefs & Policy Articles', href: '#publications', tag: `${blogArticles.length} Briefs` },
              { label: 'State Development Comparator', href: '#state-comparator', tag: 'Interactive' },
              { label: 'CSR & Regulatory Policy Tracker', href: '#policy-tracker', tag: 'Live Bulletins' },
              { label: 'Certificate Verification Portal', href: '#verify-certificate', tag: 'Verify ID' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2.5 flex items-center justify-between gap-4 text-ink hover:text-primary-600 transition-colors"
              >
                <span className="font-medium">{item.label}</span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  {item.tag}
                </span>
              </a>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Editorial Publication Row List — Internal Blog Pages */}
      <section id="publications" className="bg-white border-b border-neutral-200">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-20">
          <ScrollReveal className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              Insights &amp; Publications
            </span>
            <h2 className="font-heading text-3xl font-bold text-ink mt-1">
              Research Briefs &amp; Policy Articles
            </h2>
          </ScrollReveal>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {blogArticles.map((post) => (
              <Link
                key={post.slug}
                href={`/resources/${post.slug}`}
                className="group py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start hover:bg-[#F7F6F3]/60 transition-colors px-2 -mx-2"
              >
                <div className="lg:col-span-3 text-xs font-semibold uppercase tracking-wider text-primary-600 pt-1">
                  {post.category} · <span className="text-ink-muted font-normal">{post.readTime}</span>
                </div>
                <div className="lg:col-span-7">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-ink group-hover:text-primary-600 transition-colors mb-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="lg:col-span-2 lg:text-right pt-1">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-primary-600">
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F6F3]">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-20 space-y-12">
          <ScrollReveal>
            <IndiaStateCompare />
          </ScrollReveal>
          <ScrollReveal>
            <PolicyTracker />
          </ScrollReveal>
          <ScrollReveal>
            <CertificateVerifier />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
