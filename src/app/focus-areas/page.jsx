import { focusAreas } from '@/data/siteContent';
import { ParallaxMedia, ScrollReveal } from '@/components/common/MotionPrimitives';
import SmoothImage from '@/components/common/SmoothImage';

export const metadata = {
  title: 'Focus Areas',
  description: 'Explore InSocia’s six core sectoral focus areas across India.',
};

export default function FocusAreasPage() {
  return (
    <>
      {/* Distinct Sectoral Hero with Direct Anchor Directory */}
      <section className="bg-[#FAF9F7] border-b border-neutral-200 -mt-24 pt-32 sm:pt-36 pb-14 sm:pb-16">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 space-y-10">
          <ScrollReveal className="max-w-4xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              Sectoral Expertise
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink leading-[1.08]">
              Six Core Focus Areas Driving Sustainable Development
            </h1>
            <p className="text-base sm:text-lg text-ink-soft max-w-3xl leading-relaxed">
              Our research, evaluations, and advisory engagements span six interconnected domains of social and environmental impact.
            </p>
          </ScrollReveal>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {focusAreas.map((area, idx) => (
              <a
                key={area.id}
                href={`#${area.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300/80 bg-white text-xs sm:text-sm font-medium text-ink hover:border-primary-500 hover:text-primary-600 transition-colors"
              >
                <span className="font-heading tabular-nums text-[11px] font-bold text-primary-600">
                  0{idx + 1}
                </span>
                <span>{area.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 divide-y divide-neutral-200">
          {focusAreas.map((area, idx) => (
            <div
              key={area.id}
              id={area.id}
              className="py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <ParallaxMedia className="aspect-[16/10] rounded-lg border border-neutral-200 bg-neutral-200">
                  <SmoothImage
                    src={area.image}
                    alt={area.title}
                    className="w-full h-full object-cover scale-110"
                  />
                </ParallaxMedia>
              </div>

              <ScrollReveal className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="font-heading tabular-nums text-xs font-semibold uppercase tracking-widest text-primary-600">
                  0{idx + 1} / Focus Area
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink mt-1.5 mb-3">
                  {area.title}
                </h2>
                <p className="text-base text-ink-soft leading-relaxed mb-6">
                  {area.summary}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-neutral-200">
                  {area.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0 mt-2" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
