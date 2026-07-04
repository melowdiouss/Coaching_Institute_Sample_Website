import { Metadata } from 'next';
import { HeroCanvas } from '@/components/three/HeroCanvas';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { Card, CardContent } from '@/components/atoms/Card';
import { FadeIn } from '@/components/animations/FadeIn';
import { SlideUp } from '@/components/animations/SlideUp';
import { CountUp } from '@/components/animations/CountUp';
import { CourseCard } from '@/components/molecules/Card';
import { FacultyCard } from '@/components/molecules/Card';
import { BatchCard } from '@/components/molecules/Card';
import Link from 'next/link';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { courses } from '@/lib/data/courses';
import { faculty } from '@/lib/data/faculty';
import { batches } from '@/lib/data/batches';
import { stats, features } from '@/lib/data/home';
import {
  GraduationCap,
  CheckCircle,
  Users,
  Clock,
  ChevronDown,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Premier Coaching Institute for JEE, NEET & Foundation',
  description: 'India\'s leading coaching institute for JEE Main, JEE Advanced, NEET, and Foundation courses. Expert faculty, proven results, and personalized guidance for your success.',
  openGraph: {
    title: 'EduPrime - Premier Coaching Institute for JEE, NEET & Foundation',
    description: 'India\'s leading coaching institute for JEE Main, JEE Advanced, NEET, and Foundation courses.',
    images: ['/images/og-image.jpg'],
  },
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <HeroCanvas />
        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="max-w-4xl">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="lg" className="mb-6 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                Admissions Open 2025-26 | Limited Seats Available
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="mb-6">
              <Heading
                as="h1"
                size="display-xl"
                weight="extrabold"
                color="gradient"
                className="text-balance"
              >
                Shape Your Future with
                <br />
                <span className="text-primary-600 dark:text-primary-400">India's Best Faculty</span>
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3} className="mb-8 max-w-2xl">
              <Paragraph size="lg" color="secondary" className="text-balance">
                Join 15,000+ successful students who cracked JEE, NEET, and Olympiads with our expert guidance, comprehensive curriculum, and personalized mentoring.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.4} className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="primary" asChild className="w-full sm:w-auto">
                <Link href="/admission">Start Your Journey</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                <Link href="/courses">Explore Courses</Link>
              </Button>
            </FadeIn>
            <FadeIn direction="up" delay={0.5} className="mt-12 flex flex-wrap items-center gap-8 text-sm text-neutral-600 dark:text-neutral-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success-500" />
                <span>94% Selection Rate</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary-500" />
                <span>120+ Expert Faculty</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-warning-500" />
                <span>15+ Years Excellence</span>
              </div>
            </FadeIn>
          </div>
        </div>
        <FadeIn direction="up" delay={0.8} className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-neutral-400" />
        </FadeIn>
      </section>

      {/* Stats Section */}
      <SectionWrapper variant="alternate" size="sm">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <FadeIn key={stat.label} direction="up" delay={index * 0.1} className="text-center">
                <CountUp
                  end={stat.value}
                  duration={2}
                  delay={index * 0.2}
                  className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-600 dark:text-primary-400"
                >
                  <span className="text-2xl md:text-3xl font-medium">{stat.suffix}</span>
                </CountUp>
                <Paragraph size="lg" color="tertiary" className="mt-2 font-medium">
                  {stat.label}
                </Paragraph>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Features Section */}
      <SectionWrapper size="lg">
        <Container>
          <SectionHeader
            badgeText="Why Choose EduPrime?"
            title="Excellence in Every Aspect of Your Preparation"
            description="From expert faculty to personalized mentoring, we provide everything you need to achieve your dream rank."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FadeIn key={feature.title} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 mb-4">
                    {feature.icon}
                  </div>
                  <Heading size="h4" weight="semibold" className="mb-2">
                    {feature.title}
                  </Heading>
                  <Paragraph color="tertiary">{feature.description}</Paragraph>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Courses Section */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <SectionHeader
            badgeText="Our Courses"
            title="Programs Designed for Your Success"
            description="Choose from our comprehensive programs tailored for JEE, NEET, and Foundation preparation."
            action={
              <Button variant="outline" size="lg" asChild>
                <Link href="/courses">View All Courses →</Link>
              </Button>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <FadeIn key={course.title} direction="up" delay={index * 0.1}>
                <CourseCard {...course} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Faculty Section */}
      <SectionWrapper size="lg">
        <Container>
          <SectionHeader
            badgeText="Our Faculty"
            title="Learn from the Best Minds"
            description="Our faculty includes IITians, NITians, AIIMS doctors, and subject experts with decades of experience."
            action={
              <Button variant="outline" size="lg" asChild>
                <Link href="/faculty">Meet All Faculty →</Link>
              </Button>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {faculty.map((member, index) => (
              <FadeIn key={member.name} direction="up" delay={index * 0.1}>
                <FacultyCard {...member} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Batches Section */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <SectionHeader
            badgeText="Upcoming Batches"
            title="Join the Next Batch Starting Soon"
            description="Limited seats available. Secure your spot in our most sought-after batches."
            action={
              <Button variant="outline" size="lg" asChild>
                <Link href="/batches">View All Batches →</Link>
              </Button>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {batches.map((batch, index) => (
              <FadeIn key={batch.courseName} direction="up" delay={index * 0.1}>
                <BatchCard {...batch} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* CTA Section */}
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
                <Link href="/admission">Apply Now</Link>
              </Button>
              <Button size="xl" variant="ghost" asChild className="w-full sm:w-auto text-white hover:bg-white/10 border-white/30">
                <Link href="/contact">Get Counselling</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}