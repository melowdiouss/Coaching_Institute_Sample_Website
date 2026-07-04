import { Metadata } from 'next';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { Card } from '@/components/atoms/Card';
import { FadeIn } from '@/components/animations/FadeIn';
import { CountUp } from '@/components/animations/CountUp';
import Link from 'next/link';
import {
  CheckCircle,
  Star,
  Users,
  Lightbulb,
  GraduationCap,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about EduPrime - India\'s premier coaching institute with 15+ years of excellence in JEE, NEET, and Foundation preparation.',
};

const milestones = [
  { year: '2010', title: 'Founded', description: 'Started with a vision to provide quality education' },
  { year: '2013', title: 'First JEE Topper', description: 'Produced AIR 1 in JEE Advanced' },
  { year: '2016', title: 'NEET Program Launch', description: 'Expanded to medical entrance preparation' },
  { year: '2019', title: 'Online Platform', description: 'Launched digital learning platform' },
  { year: '2022', title: '10,000+ Selections', description: 'Crossed milestone of 10,000 successful students' },
  { year: '2024', title: 'Pan India Presence', description: 'Centers across 15+ cities in India' },
];

const values = [
  {
    icon: <CheckCircle className="w-6 h-6" />,
    title: 'Integrity',
    description: 'We uphold the highest standards of honesty and transparency in all our dealings.',
  },
  {
    icon: <Star className="w-6 h-6" />,
    title: 'Excellence',
    description: 'We strive for excellence in everything we do, from teaching to student support.',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Student First',
    description: 'Every decision we make puts our students\' success and well-being first.',
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: 'Innovation',
    description: 'We continuously innovate our teaching methods and technology for better learning.',
  },
];

const leadership = [
  {
    name: 'Mr. Rajesh Gupta',
    role: 'Founder & CEO',
    bio: 'IIT Delhi alumnus with 20+ years in education. Visionary behind EduPrime\'s success.',
    image: '/images/team/rajesh-gupta.jpg',
  },
  {
    name: 'Dr. Priya Sharma',
    role: 'Academic Director',
    bio: 'AIIMS graduate, former faculty. Leads curriculum development and faculty training.',
    image: '/images/team/priya-sharma.jpg',
  },
  {
    name: 'Mr. Amit Singh',
    role: 'Operations Head',
    bio: 'IIM Ahmedabad alumnus. Manages operations, technology, and student experience.',
    image: '/images/team/amit-singh.jpg',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper variant="gradient" size="lg">
        <Container size="2xl">
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="md" className="mb-4">
                About EduPrime
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                15+ Years of Excellence in Education
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Founded in 2010 with a mission to democratize quality education, EduPrime has grown into India\'s most trusted coaching institute for JEE, NEET, and Foundation courses.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.4} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/admission">Join Us Today</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white/10">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Mission & Vision */}
      <SectionWrapper size="lg">
        <Container size="2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <FadeIn direction="left">
                <Badge variant="primary" size="md" className="mb-4">
                  Our Purpose
                </Badge>
              </FadeIn>
              <FadeIn direction="left" delay={0.1}>
                <Heading size="display-md" weight="bold" className="mb-6">
                  Empowering Every Student to Achieve Their Dreams
                </Heading>
              </FadeIn>
              <FadeIn direction="left" delay={0.2}>
                <Paragraph size="lg" color="secondary" className="mb-6">
                  At EduPrime, we believe that every student has the potential to excel. Our mission is to provide the right guidance, resources, and environment to unlock that potential. We don\'t just teach subjects; we build confidence, critical thinking, and a lifelong love for learning.
                </Paragraph>
              </FadeIn>
              <FadeIn direction="left" delay={0.3}>
                <Paragraph size="lg" color="secondary" className="mb-8">
                  Our vision is to become the world\'s most student-centric education platform, where quality education is accessible to every aspiring student regardless of their background or location.
                </Paragraph>
              </FadeIn>
              <FadeIn direction="left" delay={0.4}>
                <Button variant="primary" size="lg" asChild>
                  <Link href="/admission">Start Your Journey</Link>
                </Button>
              </FadeIn>
            </div>
            <div className="relative">
              <FadeIn direction="right" delay={0.2}>
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 p-1">
                  <div className="w-full h-full rounded-xl bg-white dark:bg-neutral-900 flex items-center justify-center">
                    <div className="text-center p-8">
                      <GraduationCap className="w-24 h-24 mx-auto text-primary-500 mb-4" />
                      <Heading size="h3" weight="bold" className="mb-2">Student Success First</Heading>
                      <Paragraph color="tertiary">Every decision driven by student outcomes</Paragraph>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Core Values */}
      <SectionWrapper variant="alternate" size="lg">
        <Container size="2xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn direction="up">
              <Badge variant="primary" size="md" className="mb-4">
                Core Values
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Heading size="display-md" weight="bold" className="mb-4">
                Principles That Guide Us
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Paragraph size="lg" color="secondary" className="max-w-2xl mx-auto">
                These values are the foundation of everything we do at EduPrime.
              </Paragraph>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <FadeIn key={value.title} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full text-center">
                  <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-950/50 flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4">
                    {value.icon}
                  </div>
                  <Heading size="h4" weight="semibold" className="mb-2">
                    {value.title}
                  </Heading>
                  <Paragraph color="tertiary">{value.description}</Paragraph>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Milestones */}
      <SectionWrapper size="lg">
        <Container size="2xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn direction="up">
              <Badge variant="primary" size="md" className="mb-4">
                Our Journey
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Heading size="display-md" weight="bold" className="mb-4">
                Milestones That Define Us
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Paragraph size="lg" color="secondary" className="max-w-2xl mx-auto">
                Every milestone represents thousands of student success stories.
              </Paragraph>
            </FadeIn>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-secondary-500 -translate-x-1/2 hidden lg:block" />
            <div className="space-y-8 lg:space-y-12">
              {milestones.map((milestone, index) => (
                <FadeIn key={milestone.year} direction={index % 2 === 0 ? 'left' : 'right'} delay={index * 0.1}>
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    <div className="flex-1 lg:w-1/2 lg:pr-12 text-right lg:text-left">
                      <div className="inline-block bg-primary-100 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400 px-4 py-2 rounded-full font-semibold text-lg mb-4">
                        {milestone.year}
                      </div>
                      <Heading size="h3" weight="bold" className="mb-2">
                        {milestone.title}
                      </Heading>
                      <Paragraph color="tertiary">{milestone.description}</Paragraph>
                    </div>
                    <div className="relative lg:w-1/2">
                      <div className="w-16 h-16 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold text-2xl mx-auto lg:ml-auto relative z-10">
                        {index + 1}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Leadership Team */}
      <SectionWrapper variant="alternate" size="lg">
        <Container size="2xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn direction="up">
              <Badge variant="primary" size="md" className="mb-4">
                Leadership Team
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Heading size="display-md" weight="bold" className="mb-4">
                Guided by Visionaries
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Paragraph size="lg" color="secondary" className="max-w-2xl mx-auto">
                Our leadership brings together decades of experience from IITs, AIIMS, and IIMs.
              </Paragraph>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((member, index) => (
              <FadeIn key={member.name} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full text-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 flex items-center justify-center mx-auto mb-4 overflow-hidden">
                    <span className="text-4xl font-bold text-primary-600 dark:text-primary-400">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <Heading size="h4" weight="bold" className="mb-1">
                    {member.name}
                  </Heading>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-3">{member.role}</p>
                  <Paragraph color="tertiary" className="mb-4">{member.bio}</Paragraph>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Stats */}
      <SectionWrapper variant="gradient" size="md">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <FadeIn direction="up" delay={0.1} className="text-center">
              <CountUp end={15000} duration={2} className="text-4xl md:text-5xl font-extrabold text-white" suffix="+" />
              <Paragraph size="lg" color="inverse" className="mt-2 opacity-90">Students Enrolled</Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="text-center">
              <CountUp end={120} duration={2} className="text-4xl md:text-5xl font-extrabold text-white" suffix="+" />
              <Paragraph size="lg" color="inverse" className="mt-2 opacity-90">Expert Faculty</Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.3} className="text-center">
              <CountUp end={94} duration={2} className="text-4xl md:text-5xl font-extrabold text-white" suffix="%" />
              <Paragraph size="lg" color="inverse" className="mt-2 opacity-90">Selection Rate</Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.4} className="text-center">
              <CountUp end={15} duration={2} className="text-4xl md:text-5xl font-extrabold text-white" suffix="+" />
              <Paragraph size="lg" color="inverse" className="mt-2 opacity-90">Years Excellence</Paragraph>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper size="lg">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn direction="up">
              <Heading size="display-md" weight="bold" className="mb-6">
                Ready to Be Part of Our Story?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="xl" color="secondary" className="mb-8">
                Join thousands of students who chose EduPrime for their success journey.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="primary" asChild>
                <Link href="/admission">Enroll Now</Link>
              </Button>
              <Button size="xl" variant="outline" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}