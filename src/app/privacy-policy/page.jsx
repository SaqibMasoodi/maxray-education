import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Privacy Policy — MaxRay Education",
  description: "Learn how MaxRay Education collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-on-surface-variant">Last updated: May 2026</p>
          </div>

          <div className="glass-card p-8 md:p-12 rounded-3xl space-y-8 text-on-surface-variant leading-relaxed">
            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                1. Information We Collect
              </h2>
              <p>
                When you use MaxRay Education&apos;s website and services, we may collect the following information:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Personal details: name, email, phone number, city, and academic information provided via our assessment form.</li>
                <li>Usage data: pages visited, time spent, device type, and browser information collected via cookies and analytics.</li>
                <li>Communication data: messages sent to us via WhatsApp, email, or the contact form.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                2. How We Use Your Information
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>To provide personalized career counselling and assessment results.</li>
                <li>To connect you with our counsellors via phone or WhatsApp.</li>
                <li>To improve our services based on aggregated, anonymized usage data.</li>
                <li>To send relevant educational updates (you can opt out at any time).</li>
              </ul>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                3. Data Sharing
              </h2>
              <p>
                We do <strong>not</strong> sell your personal data to third parties. Your information may be shared only with:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Our internal counselling team for follow-up.</li>
                <li>Partner universities or institutions, only with your explicit consent.</li>
                <li>Service providers (e.g., Google Sheets for data storage) under strict confidentiality.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                4. Data Security
              </h2>
              <p>
                We implement industry-standard security measures to protect your information. However, no method of electronic transmission or storage is 100% secure. We strive to use commercially acceptable means to protect your personal data.
              </p>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                5. Your Rights
              </h2>
              <p>You have the right to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Access the personal data we hold about you.</li>
                <li>Request correction of inaccurate data.</li>
                <li>Request deletion of your data.</li>
                <li>Opt out of marketing communications.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                6. Contact Us
              </h2>
              <p>
                For any privacy-related queries, reach us at{" "}
                <a href="mailto:privacy@maxrayeducation.com" className="text-secondary font-semibold hover:underline">
                  privacy@maxrayeducation.com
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
