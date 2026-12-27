import PageHeader from '@/components/common/PageHeader';

export const metadata = {
  title: 'Accessibility Statement',
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Inclusivity"
        title="Accessibility Statement"
        description="InSocia is committed to ensuring digital accessibility for people of all abilities."
      />
      <section className="bg-white">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-14 space-y-6 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            We continually work to improve the accessibility and usability of our digital platforms in alignment with WCAG 2.1 AA standards, including high-contrast typography, keyboard navigation, and reduced-motion support.
          </p>
          <p>
            If you encounter any accessibility barriers, please write to{' '}
            <a href="mailto:info@insocia.in" className="text-primary-600 underline">info@insocia.in</a>.
          </p>
        </div>
      </section>
    </>
  );
}
