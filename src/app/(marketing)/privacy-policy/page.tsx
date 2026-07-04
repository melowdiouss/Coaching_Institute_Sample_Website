import { Metadata } from 'next';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { FadeIn } from '@/components/animations/FadeIn';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'EduPrime Privacy Policy - How we collect, use, and protect your personal information.',
  robots: 'noindex, follow',
};

export default function PrivacyPolicyPage() {
  const lastUpdated = 'January 1, 2025';

  return (
    <>
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                Privacy Policy
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Your privacy is important to us. This policy explains how we collect, use, and protect your information.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <p className="text-sm text-white/70">Last updated: {lastUpdated}</p>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper size="lg">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            <FadeIn direction="up">
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">1. Information We Collect</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  We collect information you provide directly to us, including:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Personal identification information (name, email, phone, address)</li>
                  <li>Academic information (grades, test scores, educational background)</li>
                  <li>Payment information (for fee processing)</li>
                  <li>Communication preferences and feedback</li>
                  <li>Usage data (website analytics, app interactions)</li>
                </ul>
                <Paragraph color="tertiary">
                  We also collect information automatically through cookies and similar technologies when you use our website and mobile app.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.1}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">2. How We Use Your Information</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  We use your information for the following purposes:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>To provide and improve our educational services</li>
                  <li>To process admissions, payments, and enrollments</li>
                  <li>To communicate with you about courses, batches, and updates</li>
                  <li>To personalize your learning experience</li>
                  <li>To send promotional offers (with your consent)</li>
                  <li>To comply with legal obligations</li>
                  <li>To improve our website, app, and services</li>
                  <li>For security and fraud prevention</li>
                </ul>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">3. Information Sharing</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  We do not sell your personal information. We may share your information only in the following circumstances:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>With your explicit consent</li>
                  <li>With service providers who perform services on our behalf (payment processors, cloud hosting, analytics)</li>
                  <li>To comply with legal obligations or protect our rights</li>
                  <li>In connection with a business transfer or merger</li>
                  <li>With educational partners for academic purposes (anonymized)</li>
                </ul>
                <Paragraph color="tertiary">
                  All third-party processors are bound by strict confidentiality agreements and data processing agreements.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.3}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">4. Data Security</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  We implement appropriate technical and organizational security measures to protect your personal information:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Encryption in transit (TLS 1.3) and at rest (AES-256)</li>
                  <li>Regular security audits and penetration testing</li>
                  <li>Access controls and authentication (MFA, RBAC)</li>
                  <li>Regular employee security training</li>
                  <li>Incident response and breach notification procedures</li>
                  <li>Data minimization and retention policies</li>
                </ul>
                <Paragraph color="tertiary">
                  While we strive to protect your information, no method of transmission over the Internet is 100% secure.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.4}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">5. Your Rights</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  Depending on your location, you may have the following rights regarding your personal information:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Right to access your personal information</li>
                  <li>Right to rectification of inaccurate data</li>
                  <li>Right to erasure (right to be forgotten)</li>
                  <li>Right to restrict processing</li>
                  <li>Right to data portability</li>
                  <li>Right to object to processing</li>
                  <li>Right to withdraw consent at any time</li>
                  <li>Right to lodge a complaint with a supervisory authority</li>
                </ul>
                <Paragraph color="tertiary">
                  To exercise these rights, contact us at privacy@eduprime.in. We respond within 30 days.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.5}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">6. Cookies and Tracking</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  We use cookies and similar technologies to enhance your experience:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Essential cookies: Required for site functionality</li>
                  <li>Analytics cookies: Help us understand site usage</li>
                  <li>Preference cookies: Remember your settings</li>
                  <li>Marketing cookies: Show relevant ads (with consent)</li>
                </ul>
                <Paragraph color="tertiary">
                  You can manage cookie preferences in your browser settings. Disabling essential cookies may affect site functionality.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.6}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">7. Children's Privacy</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  Our services are not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.7}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">8. International Transfers</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place, including Standard Contractual Clauses and adequacy decisions.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.8}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">9. Changes to This Policy</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date. Continued use of our services constitutes acceptance of the updated policy.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.9}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">10. Contact Us</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </Paragraph>
                <div className="space-y-2 text-neutral-700 dark:text-neutral-300">
                  <p>Email: privacy@eduprime.in</p>
                  <p>Phone: +91 98765 43210</p>
                  <p>Address: 123 Education Street, Knowledge City, KC 12345</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}