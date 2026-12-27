import PageHeader from '@/components/common/PageHeader';

export const metadata = {
  title: 'Cookie Policy',
  description: 'How InSocia Development Consultancy LLP uses cookies and respects your privacy preferences.',
};

export default function CookiePolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Compliance"
        title="Cookie Policy"
        description="Transparent information about the cookies and local storage used on InSocia’s digital platform."
      />
      <section className="bg-white">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-14 space-y-6 text-sm sm:text-base text-ink-soft leading-relaxed">
          <div>
            <h2 className="font-heading text-2xl font-bold text-ink mb-2">1. Essential Cookies &amp; Storage</h2>
            <p>
              Strictly necessary browser storage (such as session preloader state and your cookie consent choice) is required for the website to function reliably and cannot be disabled.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-ink mb-2">2. Functional Preferences</h2>
            <p>
              Functional storage remembers your interactive tool selections (such as your NGO M&amp;E readiness progress) during your visit.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-ink mb-2">3. Managing Your Preferences</h2>
            <p>
              In accordance with the Digital Personal Data Protection (DPDP) Act and international privacy standards, you may update or withdraw your consent at any time using the <strong>Cookie Settings</strong> link in the website footer.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
