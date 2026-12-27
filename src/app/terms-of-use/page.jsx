import PageHeader from '@/components/common/PageHeader';

export const metadata = {
  title: 'Terms of Use',
};

export default function TermsOfUsePage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Use"
        description="Terms governing access to InSocia Development Consultancy LLP’s website, research briefs, and verification tools."
      />
      <section className="bg-white">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-14 space-y-6 text-sm sm:text-base text-ink-soft leading-relaxed">
          <p>
            All publications, frameworks (including the HAVEN Framework), and diagnostic tools on this website are the intellectual property of InSocia Development Consultancy LLP unless otherwise credited.
          </p>
          <p>
            The Certificate Verification Portal is provided solely for authenticating certificates issued by InSocia. Unauthorized alteration or misrepresentation of certificates is strictly prohibited.
          </p>
        </div>
      </section>
    </>
  );
}
