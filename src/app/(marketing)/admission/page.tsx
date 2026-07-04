import { Metadata } from 'next';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { Card } from '@/components/atoms/Card';
import { FormField } from '@/components/molecules/FormField';
import { FadeIn } from '@/components/animations/FadeIn';
import { CountUp } from '@/components/animations/CountUp';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import Link from 'next/link';
import {
  FileText,
  CheckCircle,
  Users,
  CreditCard,
  Calendar,
  GraduationCap,
  Star,
  Clock,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Admission Process',
  description: 'Learn about EduPrime admission process, eligibility criteria, fee structure, scholarships, and how to apply for JEE, NEET, and Foundation courses.',
};

const steps = [
  {
    number: '01',
    title: 'Online Registration',
    description: 'Fill out the online application form with your personal and academic details. Upload required documents.',
    icon: <FileText className="w-6 h-6" />,
  },
  {
    number: '02',
    title: 'Admission Test',
    description: 'Appear for the EduPrime Admission Test (EPAT) online or at our centers. Test covers aptitude and subject knowledge.',
    icon: <FileText className="w-6 h-6" />,
  },
  {
    number: '03',
    title: 'Counselling Session',
    description: 'Based on test scores, attend a personalized counselling session with our academic advisors to choose the right course.',
    icon: <Users className="w-6 h-6" />,
  },
  {
    number: '04',
    title: 'Fee Payment',
    description: 'Pay the course fee online or at our center. Flexible EMI options available. Scholarship adjustments applied automatically.',
    icon: <CreditCard className="w-6 h-6" />,
  },
  {
    number: '05',
    title: 'Batch Allocation',
    description: 'Get assigned to your batch based on preferences, test scores, and availability. Receive schedule and study material.',
    icon: <Calendar className="w-6 h-6" />,
  },
  {
    number: '06',
    title: 'Classes Begin',
    description: 'Start your journey with orientation, receive study material, meet faculty, and begin your path to success.',
    icon: <GraduationCap className="w-6 h-6" />,
  },
];

const feeStructure = [
  { program: 'JEE Advanced (2 Years)', offline: '₹1,80,000', online: '₹1,50,000', hybrid: '₹1,65,000', emi: '₹7,500/month' },
  { program: 'JEE Main (1 Year)', offline: '₹1,20,000', online: '₹1,00,000', hybrid: '₹1,10,000', emi: '₹10,000/month' },
  { program: 'NEET Medical (2 Years)', offline: '₹1,60,000', online: '₹1,30,000', hybrid: '₹1,45,000', emi: '₹6,600/month' },
  { program: 'NEET Crash (6 Months)', offline: '₹85,000', online: '₹70,000', hybrid: '₹78,000', emi: '₹14,000/month' },
  { program: 'Foundation (1 Year)', offline: '₹75,000', online: '₹60,000', hybrid: '₹68,000', emi: '₹6,250/month' },
  { program: 'Olympiads (1 Year)', offline: '₹65,000', online: '₹55,000', hybrid: '₹60,000', emi: '₹5,400/month' },
];

const scholarships = [
  {
    name: 'Merit Scholarship',
    criteria: 'Top 1% in EPAT / JEE Advanced AIR < 500 / NEET AIR < 100',
    benefit: 'Up to 100% Fee Waiver',
    icon: <Star className="w-6 h-6" />,
  },
  {
    name: 'Early Bird Discount',
    criteria: 'Apply before 31st December for next academic session',
    benefit: '10% Fee Discount',
    icon: <Clock className="w-6 h-6" />,
  },
];

export default function AdmissionPage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="md" className="mb-4">
                Admission Process
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                Simple & Transparent Admission Process
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Our 6-step admission process ensures every student gets the right guidance and course for their goals.
              </Paragraph>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Steps Section */}
      <SectionWrapper size="lg">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <FadeIn key={step.number} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-950/50 flex items-center justify-center text-primary-600 dark:text-primary-400">
                      {step.icon}
                    </div>
                    <div>
                      <span className="inline-block bg-primary-100 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                        Step {step.number}
                      </span>
                      <Heading size="h4" weight="semibold" className="mb-2">
                        {step.title}
                      </Heading>
                      <Paragraph color="tertiary">{step.description}</Paragraph>
                    </div>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Fee Structure */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <SectionHeader
            badgeText="Fee Structure"
            title="Transparent Pricing for Every Program"
            description="All fees inclusive of GST, study material, and test series. Flexible EMI options available."
            centered
          />
          <FadeIn direction="up" delay={0.2}>
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800">
                    <th className="px-4 pb-4 font-semibold text-neutral-900 dark:text-neutral-50">Program</th>
                    <th className="px-4 pb-4 font-semibold text-neutral-900 dark:text-neutral-50">Offline</th>
                    <th className="px-4 pb-4 font-semibold text-neutral-900 dark:text-neutral-50">Online</th>
                    <th className="px-4 pb-4 font-semibold text-neutral-900 dark:text-neutral-50">Hybrid</th>
                    <th className="px-4 pb-4 font-semibold text-neutral-900 dark:text-neutral-50">EMI (Monthly)</th>
                  </tr>
                </thead>
                <tbody>
                  {feeStructure.map((fee, index) => (
                    <tr key={fee.program} className="border-b border-neutral-100 dark:border-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-900/50">
                      <td className="px-4 py-4 font-medium text-neutral-900 dark:text-neutral-50">{fee.program}</td>
                      <td className="px-4 py-4 text-neutral-700 dark:text-neutral-300">{fee.offline}</td>
                      <td className="px-4 py-4 text-neutral-700 dark:text-neutral-300">{fee.online}</td>
                      <td className="px-4 py-4 text-neutral-700 dark:text-neutral-300">{fee.hybrid}</td>
                      <td className="px-4 py-4 text-primary-600 dark:text-primary-400 font-medium">{fee.emi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </Container>
      </SectionWrapper>

      {/* Scholarships */}
      <SectionWrapper size="lg">
        <Container>
          <SectionHeader
            badgeText="Scholarships & Discounts"
            title="Making Quality Education Accessible"
            description="We believe financial constraints shouldn't stop deserving students. Multiple scholarships can be combined."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {scholarships.map((scholarship, index) => (
              <FadeIn key={scholarship.name} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-warning-100 dark:bg-warning-950/50 flex items-center justify-center text-warning-600 dark:text-warning-400">
                      {scholarship.icon}
                    </div>
                    <div>
                      <Heading size="h4" weight="semibold" className="mb-2">
                        {scholarship.name}
                      </Heading>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">{scholarship.criteria}</p>
                      <span className="inline-block bg-success-100 dark:bg-success-950/50 text-success-600 dark:text-success-400 px-3 py-1 rounded-full text-sm font-semibold">
                        {scholarship.benefit}
                      </span>
                    </div>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Additional Scholarships */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <SectionHeader
            badgeText="More Ways to Save"
            title="Additional Discounts & Financial Aid"
            description="Explore more options to make your education affordable."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Sibling Discount', benefit: '15% each', icon: <Users className="w-6 h-6" /> },
              { name: 'Defence/Ex-servicemen', benefit: '20% off', icon: <CheckCircle className="w-6 h-6" /> },
              { name: 'Need-based Aid', benefit: 'Case by case', icon: <CreditCard className="w-6 h-6" /> },
              { name: 'Alumni Referral', benefit: '5% discount', icon: <Star className="w-6 h-6" /> },
            ].map((item, index) => (
              <FadeIn key={item.name} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full text-center">
                  <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-950/50 flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4">
                    {item.icon}
                  </div>
                  <Heading size="h4" weight="semibold" className="mb-2">
                    {item.name}
                  </Heading>
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">{item.benefit}</span>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn direction="up">
              <Heading size="display-md" weight="bold" color="inverse" className="mb-6">
                Ready to Start Your Journey?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90">
                Join thousands of successful students. Admissions open for 2025-26 session.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" asChild className="w-full sm:w-auto">
                <Link href="/contact">Start Application</Link>
              </Button>
              <Button size="xl" variant="outline" asChild className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                <Link href="/contact">Talk to Counsellor</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}