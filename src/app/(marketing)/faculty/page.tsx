import { Metadata } from 'next';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { Card } from '@/components/atoms/Card';
import { FacultyCard } from '@/components/molecules/Card';
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import {
  Users,
  CheckCircle,
  Clock,
  MessageCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Faculty',
  description: 'Meet our expert faculty - IITians, NITians, AIIMS doctors, and subject experts with decades of teaching experience.',
};

const allFaculty = [
  {
    name: 'Prof. Rajesh Kumar',
    designation: 'HOD Physics | IIT Delhi Alumnus',
    department: 'Physics',
    image: '/images/faculty/rajesh-kumar.jpg',
    experience: '18+ Years',
    qualification: 'M.Tech IIT Delhi',
    rating: 4.9,
    studentsCount: 15000,
    coursesCount: 8,
    specializations: ['Mechanics', 'Electrodynamics', 'Modern Physics', 'Optics'],
  },
  {
    name: 'Dr. Priya Sharma',
    designation: 'HOD Biology | AIIMS Faculty',
    department: 'Biology',
    image: '/images/faculty/priya-sharma.jpg',
    experience: '15+ Years',
    qualification: 'MD AIIMS Delhi',
    rating: 4.8,
    studentsCount: 12000,
    coursesCount: 6,
    specializations: ['Genetics', 'Ecology', 'Human Physiology', 'Biotechnology'],
  },
  {
    name: 'Prof. Amit Singh',
    designation: 'HOD Chemistry | IIT Bombay Alumnus',
    department: 'Chemistry',
    image: '/images/faculty/amit-singh.jpg',
    experience: '20+ Years',
    qualification: 'Ph.D. IIT Bombay',
    rating: 4.9,
    studentsCount: 18000,
    coursesCount: 10,
    specializations: ['Organic Chemistry', 'Physical Chemistry', 'Inorganic Chemistry'],
  },
  {
    name: 'Prof. Sunita Rao',
    designation: 'Senior Mathematics Faculty',
    department: 'Mathematics',
    image: '/images/faculty/sunita-rao.jpg',
    experience: '16+ Years',
    qualification: 'M.Sc. IISc Bangalore',
    rating: 4.8,
    studentsCount: 14000,
    coursesCount: 7,
    specializations: ['Calculus', 'Algebra', 'Coordinate Geometry', 'Probability'],
  },
  {
    name: 'Prof. Vikram Patel',
    designation: 'Physics Faculty | IIT Kanpur Alumnus',
    department: 'Physics',
    image: '/images/faculty/vikram-patel.jpg',
    experience: '12+ Years',
    qualification: 'M.Tech IIT Kanpur',
    rating: 4.7,
    studentsCount: 8000,
    coursesCount: 5,
    specializations: ['Thermodynamics', 'Quantum Mechanics', 'Statistical Physics'],
  },
  {
    name: 'Dr. Anjali Mehta',
    designation: 'Chemistry Faculty | NIT Trichy Alumnus',
    department: 'Chemistry',
    image: '/images/faculty/anjali-mehta.jpg',
    experience: '10+ Years',
    qualification: 'Ph.D. NIT Trichy',
    rating: 4.7,
    studentsCount: 6000,
    coursesCount: 4,
    specializations: ['Organic Synthesis', 'Coordination Chemistry', 'Spectroscopy'],
  },
  {
    name: 'Prof. Ramesh Iyer',
    designation: 'Mathematics Faculty | IIT Madras Alumnus',
    department: 'Mathematics',
    image: '/images/faculty/ramesh-iyer.jpg',
    experience: '14+ Years',
    qualification: 'M.Sc. IIT Madras',
    rating: 4.8,
    studentsCount: 10000,
    coursesCount: 6,
    specializations: ['Vector Calculus', 'Differential Equations', 'Complex Analysis'],
  },
  {
    name: 'Dr. Kavya Nair',
    designation: 'Biology Faculty | AIIMS Jodhpur Alumnus',
    department: 'Biology',
    image: '/images/faculty/kavya-nair.jpg',
    experience: '8+ Years',
    qualification: 'MD AIIMS Jodhpur',
    rating: 4.6,
    studentsCount: 5000,
    coursesCount: 3,
    specializations: ['Molecular Biology', 'Immunology', 'Neurobiology'],
  },
];

const departments = ['All', 'Physics', 'Chemistry', 'Mathematics', 'Biology'];

export default function FacultyPage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="md" className="mb-4">
                Our Faculty
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                Learn from the Best Minds
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Our faculty includes IITians, NITians, AIIMS doctors, and subject experts with decades of teaching experience.
              </Paragraph>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Department Filter */}
      <SectionWrapper size="sm">
        <Container>
          <FadeIn direction="up">
            <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Faculty departments">
              {departments.map((dept, index) => (
                <button
                  key={dept}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    index === 0
                      ? 'bg-primary-600 text-white shadow-elevation-2'
                      : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-primary-50 dark:hover:bg-primary-950/50 hover:text-primary-600 dark:hover:text-primary-400 border border-neutral-200 dark:border-neutral-700'
                  }`}
                  aria-pressed={index === 0}
                >
                  {dept}
                </button>
              ))}
            </div>
          </FadeIn>
        </Container>
      </SectionWrapper>

      {/* Faculty Grid */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {allFaculty.map((faculty, index) => (
              <FadeIn key={faculty.name} direction="up" delay={index * 0.05}>
                <FacultyCard {...faculty} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Faculty Stats */}
      <SectionWrapper size="lg">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <FadeIn direction="up" delay={0.1} className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-primary-600 dark:text-primary-400 mb-2">120+</div>
              <Paragraph size="lg" color="tertiary">Expert Faculty</Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-primary-600 dark:text-primary-400 mb-2">15+</div>
              <Paragraph size="lg" color="tertiary">Avg. Experience</Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.3} className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-primary-600 dark:text-primary-400 mb-2">95%</div>
              <Paragraph size="lg" color="tertiary">IIT/NIT Alumni</Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.4} className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-primary-600 dark:text-primary-400 mb-2">50000+</div>
              <Paragraph size="lg" color="tertiary">Students Mentored</Paragraph>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Teaching Methodology */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn direction="up">
              <Badge variant="primary" size="md" className="mb-4">
                Teaching Methodology
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Heading size="display-md" weight="bold" className="mb-4">
                How Our Faculty Makes the Difference
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Paragraph size="lg" color="secondary" className="max-w-2xl mx-auto">
                Our faculty doesn't just teach - they mentor, inspire, and guide every student to their full potential.
              </Paragraph>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Users className="w-6 h-6" />,
                title: 'Personalized Mentoring',
                description: 'One-on-one guidance, doubt sessions, and customized study plans for each student.',
              },
              {
                icon: <CheckCircle className="w-6 h-6" />,
                title: 'Concept-Based Learning',
                description: 'Deep focus on fundamental concepts with real-world applications and problem-solving.',
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: 'Regular Assessments',
                description: 'Weekly tests, mock exams, detailed analysis, and All India Rank prediction.',
              },
              {
                icon: <MessageCircle className="w-6 h-6" />,
                title: '24/7 Doubt Support',
                description: 'Round-the-clock doubt resolution through app, live sessions, and discussion forums.',
              },
            ].map((method, index) => (
              <FadeIn key={method.title} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full text-center">
                  <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-950/50 flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4">
                    {method.icon}
                  </div>
                  <Heading size="h4" weight="semibold" className="mb-2">
                    {method.title}
                  </Heading>
                  <Paragraph color="tertiary">{method.description}</Paragraph>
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
                Want to Learn from the Best?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90">
                Join our batches taught by India's top faculty. Limited seats available.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" asChild className="w-full sm:w-auto">
                <Link href="/batches">View Available Batches</Link>
              </Button>
              <Button size="xl" variant="outline" asChild className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                <Link href="/contact">Talk to Our Faculty</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}