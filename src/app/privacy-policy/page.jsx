import PageHeader from '@/components/common/PageHeader';

export const metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="InSocia Development Consultancy LLP respects your privacy and handles institutional and personal data responsibly."
      />
      <section className="bg-white">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-14 space-y-6 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            InSocia Development Consultancy LLP (“InSocia”) collects contact and institutional details solely when voluntarily submitted through our inquiry, Impact Pool enlistment, or M&amp;E diagnostic forms.
          </p>
          <p>
            We do not sell, rent, or trade personal information with third parties. Primary research data collected during evaluations is anonymized and governed by strict ethical consent protocols.
          </p>
          <p>
            For data access or deletion requests, contact{' '}
            <a href="mailto:info@insocia.in" className="text-primary-600 underline">info@insocia.in</a>.
          </p>
        </div>
      </section>
    </>
  );
}
