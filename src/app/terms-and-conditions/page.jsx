import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Terms & Conditions — MaxRay Education",
  description: "Terms and conditions for using MaxRay Education's website and services.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 bg-white min-h-screen">
        <article className="px-6 md:px-8 max-w-[860px] mx-auto">
          <div className="mb-12">
            <div className="text-secondary font-bold tracking-widest text-xs uppercase mb-4">
              Legal
            </div>
            <h1 className="font-[var(--font-display)] text-4xl font-extrabold text-on-surface mb-4">
              Terms & Conditions
            </h1>
            <p className="text-on-surface-variant">Last updated: May 2026</p>
          </div>

          <div className="glass-card p-8 md:p-12 rounded-3xl space-y-8 text-on-surface-variant leading-relaxed">
            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing and using the MaxRay Education website and services, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                2. Services
              </h2>
              <p>
                MaxRay Education provides career counselling, educational assessment, university shortlisting, and related guidance services. Our recommendations are advisory in nature and do not guarantee admission to any specific institution.
              </p>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                3. User Responsibilities
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>You agree to provide accurate and complete information in all forms and assessments.</li>
                <li>You are responsible for maintaining the confidentiality of any account credentials.</li>
                <li>You agree not to misuse the website or attempt to access it through unauthorized means.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                4. Intellectual Property
              </h2>
              <p>
                All content on this website — including text, graphics, logos, assessments, and design elements — is the property of MaxRay Education and protected by intellectual property laws. You may not reproduce, distribute, or modify any content without our written permission.
              </p>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                5. Limitation of Liability
              </h2>
              <p>
                MaxRay Education provides career guidance and counselling on a best-effort basis. We are not liable for admission outcomes, visa decisions, or any financial losses arising from following our recommendations. All decisions made based on our guidance are ultimately the responsibility of the user.
              </p>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                6. Fee & Payment Policy
              </h2>
              <p>
                The initial career assessment is free of charge. Premium counselling packages, if applicable, will be clearly communicated with pricing before any payment is required. All payments are non-refundable unless stated otherwise.
              </p>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                7. Modifications
              </h2>
              <p>
                MaxRay Education reserves the right to modify these terms at any time. Continued use of the website after changes constitutes acceptance of the updated terms.
              </p>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                8. Contact
              </h2>
              <p>
                For questions about these terms, contact us at{" "}
                <a href="mailto:legal@maxrayeducation.com" className="text-secondary font-semibold hover:underline">
                  legal@maxrayeducation.com
                </a>{" "}
                or via WhatsApp at{" "}
                <a href="https://wa.me/918493045943" className="text-secondary font-semibold hover:underline">
                  +91 84930 45943
                </a>.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
