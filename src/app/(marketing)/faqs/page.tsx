import { Metadata } from 'next';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { Card } from '@/components/atoms/Card';
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import { FAQsContent } from './FAQsContent';
import {
  Search,
  ChevronDown,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Find answers to common questions about EduPrime courses, admissions, fees, batches, and more.',
};

const faqCategories = [
  { id: 'general', label: 'General', icon: '❓' },
  { id: 'admission', label: 'Admission', icon: '📝' },
  { id: 'courses', label: 'Courses', icon: '📚' },
  { id: 'fees', label: 'Fees & Payments', icon: '💰' },
  { id: 'batches', label: 'Batches & Schedule', icon: '📅' },
  { id: 'online', label: 'Online Learning', icon: '💻' },
];

const faqs = [
  // General
  {
    category: 'general',
    question: 'What is EduPrime?',
    answer: 'EduPrime is India\'s premier coaching institute for JEE (Main & Advanced), NEET, Foundation courses (Class 8-10), and Olympiad preparation. Founded in 2010, we have 15+ years of excellence with 94% selection rate and 120+ expert faculty.',
  },
  {
    category: 'general',
    question: 'Where are your centers located?',
    answer: 'We have centers across 15+ cities in India including Delhi, Mumbai, Bangalore, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, and more. We also offer comprehensive online programs accessible from anywhere.',
  },
  {
    category: 'general',
    question: 'What makes EduPrime different from other coaching institutes?',
    answer: 'Our key differentiators: 1) Expert faculty from IITs, NITs, AIIMS with 15+ years avg experience, 2) Personalized mentoring with 1:30 teacher-student ratio, 3) 24/7 doubt support, 4) Comprehensive test series with AI-powered analysis, 5) Flexible learning modes (online/offline/hybrid), 6) Proven track record with 94% selection rate.',
  },
  {
    category: 'general',
    question: 'Do you offer demo classes?',
    answer: 'Yes, we offer free demo classes for all our programs. You can attend a live demo class online or visit our nearest center. Book your demo through our website or contact our admissions team.',
  },

  // Admission
  {
    category: 'admission',
    question: 'What is the admission process?',
    answer: 'Our 6-step admission process: 1) Online Registration, 2) EduPrime Admission Test (EPAT), 3) Personalized Counselling, 4) Fee Payment (with EMI options), 5) Batch Allocation, 6) Classes Begin. The process typically takes 3-5 working days.',
  },
  {
    category: 'admission',
    question: 'What are the eligibility criteria for JEE programs?',
    answer: 'For JEE programs: Class 12 passed/appearing with Physics, Chemistry, Mathematics. Minimum 75% in Class 12 (65% for SC/ST). Age 17-25 years (relaxation for reserved categories). Maximum 2 attempts for JEE Advanced.',
  },
  {
    category: 'admission',
    question: 'What are the eligibility criteria for NEET programs?',
    answer: 'For NEET programs: Class 12 passed/appearing with Physics, Chemistry, Biology. Minimum 50% in PCB (40% for reserved categories). Age 17-25 years (relaxation applicable). No attempt limit for NEET.',
  },
  {
    category: 'admission',
    question: 'What documents are required for admission?',
    answer: 'Required documents: Class 10 & 12 marksheets, valid photo ID (Aadhaar/Passport), 6 passport-size photographs, category certificate (if applicable), domicile certificate (if applicable), transfer/migration certificate, medical fitness certificate.',
  },
  {
    category: 'admission',
    question: 'Can I get admission without taking the entrance test?',
    answer: 'Direct admission is available for students with exceptional academic records (JEE Advanced AIR < 500, NEET AIR < 100, Board 95%+). Merit scholarship recipients may also get direct admission. Contact admissions team for details.',
  },

  // Courses
  {
    category: 'courses',
    question: 'What courses do you offer?',
    answer: 'We offer: JEE Advanced (2 Years), JEE Main (1 Year), NEET Medical (2 Years), NEET Crash Course (6 Months), Foundation Class 9-10 (1 Year), Foundation Class 11-12 Bridge (1 Year), Olympiad Excellence (1 Year), Board + JEE/NEET Integrated (2 Years).',
  },
  {
    category: 'courses',
    question: 'What is the difference between Regular, Weekend, and Crash Course batches?',
    answer: 'Regular: 5-6 days/week, 4-5 hours/day (comprehensive). Weekend: Sat-Sun only, 6-8 hours/day (for working students/school-goers). Crash Course: Intensive 4-6 months, 6-8 hours/day (last-minute preparation). All cover same syllabus with different pacing.',
  },
  {
    category: 'courses',
    question: 'Do you provide study material?',
    answer: 'Yes, comprehensive study material is included in all courses: printed books, digital notes, video lectures, daily practice problems (DPPs), previous year papers, formula sheets, and revision notes. Available in both physical and digital formats.',
  },
  {
    category: 'courses',
    question: 'Can I switch courses after enrollment?',
    answer: 'Yes, course switching is allowed within the first 30 days subject to seat availability and eligibility. A nominal administrative fee applies. Academic advisors help you choose the right course during counselling.',
  },

  // Fees
  {
    category: 'fees',
    question: 'What is the fee structure?',
    answer: 'Fees vary by program and mode: JEE Advanced 2Yr (₹1.8L offline, ₹1.5L online), NEET 2Yr (₹1.6L offline, ₹1.3L online), Foundation 1Yr (₹75K offline, ₹60K online). All fees inclusive of GST, study material, and test series. EMI options available.',
  },
  {
    category: 'fees',
    question: 'Do you offer EMI options?',
    answer: 'Yes, 0% interest EMI available for all programs (6-24 months). No processing fee. EMI calculated after scholarship adjustments. Partner banks include HDFC, ICICI, Axis, Bajaj Finserv. Minimum EMI starts at ₹5,000/month.',
  },
  {
    category: 'fees',
    question: 'What scholarships are available?',
    answer: 'Merit Scholarship (up to 100% fee waiver for top EPAT performers), Early Bird Discount (10% before Dec 31), Sibling Discount (15% each), Defence/Ex-servicemen (20%), Need-based financial aid. Multiple scholarships can be combined.',
  },
  {
    category: 'fees',
    question: 'What is your refund policy?',
    answer: 'Full refund within 7 days of enrollment (minus ₹5,000 admin fee). Pro-rata refund up to 30 days. No refund after 30 days. Medical/emergency cases reviewed individually. Refund processed within 15 working days.',
  },

  // Batches
  {
    category: 'batches',
    question: 'What are the batch timings?',
    answer: 'Regular: 9 AM - 1 PM or 2 PM - 6 PM. Weekend: Sat-Sun 10 AM - 4 PM. Evening: 4 PM - 8 PM. Morning: 7 AM - 10 AM. Online batches have flexible timing with recorded sessions. Custom timings available 24/7.',
  },
  {
    category: 'batches',
    question: 'What is the batch size?',
    answer: 'Offline: 40-60 students for personalized attention. Online: 50-80 students. Small group premium batches: 15-20 students. All batches maintain optimal teacher-student ratio for effective learning.',
  },
  {
    category: 'batches',
    question: 'Can I change my batch after joining?',
    answer: 'Yes, batch change allowed within first 15 days subject to seat availability. One free change allowed. Subsequent changes incur ₹2,000 fee. Academic performance and attendance considered for premium batch upgrades.',
  },
  {
    category: 'batches',
    question: 'What happens if I miss a class?',
    answer: 'All live classes are recorded and available on the student portal within 2 hours. You can watch recordings anytime. Doubt sessions cover missed topics. Attendance tracked but not mandatory for online students.',
  },

  // Online Learning
  {
    category: 'online',
    question: 'How does online learning work?',
    answer: 'Live interactive classes via our proprietary platform with real-time chat, polls, whiteboard, and breakout rooms. Recordings available 24/7. Digital study material, DPPs, and tests on mobile app. Dedicated doubt resolution team available 12 hours/day.',
  },
  {
    category: 'online',
    question: 'What are the technical requirements for online classes?',
    answer: 'Minimum: 4GB RAM, stable internet (2+ Mbps), webcam, microphone. Recommended: 8GB RAM, 10+ Mbps, dual monitor. Works on Windows, Mac Linux, Mac, Linux, iOS, Android. Chrome/Firefox/Safari supported. Mobile app available for iOS/Android.',
  },
  {
    category: 'online',
    question: 'Can I switch from online to offline mode?',
    answer: 'Yes, mode switching allowed subject to seat availability and batch compatibility. One free switch per academic year. Fee difference adjusted (offline typically higher). Academic continuity maintained with same faculty where possible.',
  },
  {
    category: 'online',
    question: 'How are doubts resolved in online mode?',
    answer: 'Multiple channels: 1) Live chat during class, 2) Dedicated doubt sessions (daily 2 hours), 3) 24/7 doubt forum with faculty/peer responses, 4) WhatsApp group for quick queries, 5) Scheduled 1-on-1 doubt sessions (premium batches). Average response time < 30 minutes.',
  },
];

export default function FAQsPage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="md" className="mb-4">
                Frequently Asked Questions
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                Quick Answers to Your Questions
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Find quick answers to common questions about our courses, admissions, fees, and more.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.4}>
              <div className="relative max-w-md mx-auto">
                <input
                  type="search"
                  placeholder="Search FAQs..."
                  className="w-full px-6 py-3 pl-12 rounded-xl bg-white/10 dark:bg-neutral-900/50 border border-white/20 dark:border-neutral-800/50 text-white dark:text-neutral-50 placeholder:text-white/50 dark:placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  aria-label="Search FAQs"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" aria-hidden="true" />
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Category Filter */}
      <SectionWrapper size="sm">
        <Container>
          <FadeIn direction="up">
            <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="FAQ categories">
              {faqCategories.map((cat, index) => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={false}
                  aria-controls={`${cat.id}-panel`}
                  id={`${cat.id}-tab`}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                    'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-primary-50 dark:hover:bg-primary-950/50 hover:text-primary-600 dark:hover:text-primary-400 border border-neutral-200 dark:border-neutral-700'
                  }`}
                >
                  <span>{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>
          </FadeIn>
        </Container>
      </SectionWrapper>

      <FAQsContent 
        faqCategories={faqCategories} 
        faqs={faqs} 
      />

      {/* Still have questions? */}
      <SectionWrapper size="lg">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn direction="up">
              <Heading size="display-md" weight="bold" className="mb-4">
                Still Have Questions?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="lg" color="secondary" className="mb-8 max-w-2xl mx-auto">
                Can't find what you're looking for? Our admissions team is here to help.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="primary" asChild className="w-full sm:w-auto">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button size="xl" variant="outline" asChild className="w-full sm:w-auto">
                <Link href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </Link>
              </Button>
              <Button size="xl" variant="ghost" asChild className="w-full sm:w-auto">
                <Link href="/admission">Book Free Counselling</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
