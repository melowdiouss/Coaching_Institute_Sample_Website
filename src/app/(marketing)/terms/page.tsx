import { Metadata } from 'next';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { FadeIn } from '@/components/animations/FadeIn';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'EduPrime Terms of Service - Terms and conditions for using our educational services.',
  robots: 'noindex, follow',
};

export default function TermsPage() {
  const lastUpdated = 'January 1, 2025';

  return (
    <>
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                Terms of Service
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Please read these terms carefully before using our services.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <p className="text-sm text-white/70">Last updated: January 1, 2025</p>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper size="lg">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            <FadeIn direction="up">
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">1. Acceptance of Terms</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  By accessing or using EduPrime's website, mobile application, or services ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Services.
                </Paragraph>
                <Paragraph color="tertiary">
                  We reserve the right to modify these Terms at any time. Continued use of our Services after changes constitutes acceptance of the modified Terms.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.1}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">2. Eligibility</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  To use our Services, you must:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Be at least 13 years old (or have parental consent if under 18)</li>
                  <li>Provide accurate and complete registration information</li>
                  <li>Not be prohibited from using our Services under applicable law</li>
                  <li>Comply with all applicable laws and regulations</li>
                </ul>
                <Paragraph color="tertiary">
                  We reserve the right to verify your eligibility and suspend or terminate accounts that violate these requirements.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">3. Account Registration</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  To access certain features, you must create an account. You agree to:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain the security of your account credentials</li>
                  <li>Notify us immediately of any unauthorized use</li>
                  <li>Accept responsibility for all activities under your account</li>
                </ul>
                <Paragraph color="tertiary">
                  We reserve the right to refuse registration or terminate accounts that violate these Terms.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.3}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">4. Course Enrollment and Fees</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  By enrolling in a course, you agree to:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Pay all applicable fees on time</li>
                  <li>Comply with the course schedule and requirements</li>
                  <li>Adhere to academic integrity policies</li>
                  <li>Respect intellectual property rights of course materials</li>
                </ul>
                <Paragraph color="tertiary" className="mb-4">
                  Fees are non-refundable after the cooling-off period (7 days), except as per our refund policy. EMI payments must be made on schedule. Late payments may result in suspension of access.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.4}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">5. Intellectual Property</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  All content, materials, and intellectual property on our Services are owned by EduPrime or our licensors. This includes:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Course content, videos, and study materials</li>
                  <li>Software, algorithms, and proprietary technology</li>
                  <li>Trademarks, logos, and brand assets</li>
                  <li>Test questions, assessments, and analytics</li>
                </ul>
                <Paragraph color="tertiary">
                  You may not reproduce, distribute, modify, or create derivative works without our written permission. Personal, non-commercial use for enrolled students is permitted.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.5}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">6. User Conduct</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  You agree not to:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Violate any applicable law or regulation</li>
                  <li>Infringe on intellectual property rights</li>
                  <li>Harass, abuse, or threaten other users</li>
                  <li>Share account credentials or allow unauthorized access</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Distribute malware, viruses, or harmful code</li>
                  <li>Engage in academic dishonesty or cheating</li>
                  <li>Disrupt or interfere with our Services</li>
                </ul>
                <Paragraph color="tertiary">
                  Violation may result in immediate suspension or termination of your account without refund.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.6}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">7. Refund Policy</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  Our refund policy is as follows:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Full refund within 7 days of enrollment (minus ₹5,000 administrative fee)</li>
                  <li>Pro-rata refund up to 30 days of enrollment</li>
                  <li>No refund after 30 days of enrollment</li>
                  <li>Medical/emergency cases reviewed individually with documentation</li>
                  <li>Refunds processed within 15 working days to original payment method</li>
                </ul>
                <Paragraph color="tertiary">
                  Scholarship amounts are deducted before refund calculation. EMI payments already made are non-refundable.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.7}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">8. Disclaimers and Limitation of Liability</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  Our Services are provided "as is" and "as available" without warranties of any kind. We do not guarantee:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Specific exam results or rankings</li>
                  <li>Admission to any particular institution</li>
                  <li>Uninterrupted or error-free access to Services</li>
                  <li>Accuracy or completeness of all content</li>
                </ul>
                <Paragraph color="tertiary" className="mb-4">
                  To the maximum extent permitted by law, EduPrime shall not be liable for any indirect, for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or opportunities.
                </Paragraph>
                <Paragraph color="tertiary">
                  Our total liability shall not exceed the amount paid by you in the 12 months preceding the claim.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.8}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">9. Termination</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  We may suspend or terminate your access to our Services at any time, with or without cause, including:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Violation of these Terms</li>
                  <li>Non-payment of fees</li>
                  <li>Extended inactivity (12+ months)</li>
                  <li>Legal or regulatory requirements</li>
                </ul>
                <Paragraph color="tertiary">
                  Upon termination, your right to use the Services ceases immediately. Provisions that should survive termination will survive.
                </Paragraph>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.9}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">10. Governing Law and Dispute Resolution</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  These Terms are governed by the laws of India. Any disputes shall be resolved through:
                </Paragraph>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 list-disc list-inside mb-6">
                  <li>Good faith negotiation between parties</li>
                  <li>Mediation under the Arbitration and Conciliation Act, 1996</li>
                  <li>Binding arbitration in Delhi, India</li>
                  <li>Exclusive jurisdiction of Delhi courts</li>
                </ul>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={1.0}>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-8">
                <Heading size="h3" weight="bold" className="mb-4">11. Contact Us</Heading>
                <Paragraph color="tertiary" className="mb-4">
                  If you have any questions about these Terms, please contact us:
                </Paragraph>
                <div className="space-y-2 text-neutral-700 dark:text-neutral-300">
                  <p>Email: legal@eduprime.in</p>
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