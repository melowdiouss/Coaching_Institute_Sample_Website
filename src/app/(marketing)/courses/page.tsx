import { Metadata } from 'next';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { Card } from '@/components/atoms/Card';
import { CourseCard } from '@/components/molecules/Card';
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import {
  Monitor,
  BookOpen,
  CheckCircle,
  MessageCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Courses',
  description: 'Explore our comprehensive JEE, NEET, and Foundation courses designed by expert faculty for your success.',
};

const allCourses = [
  {
    title: 'JEE Advanced Program',
    description: 'Comprehensive 2-year program for IIT JEE Advanced with focus on concept building and problem solving.',
    image: '/images/courses/jee-advanced.jpg',
    instructor: 'Prof. Rajesh Kumar',
    duration: '2 Years',
    level: 'Advanced' as const,
    price: 180000,
    originalPrice: 220000,
    rating: 4.9,
    studentsCount: 2500,
    category: 'JEE',
  },
  {
    title: 'JEE Main Program',
    description: 'Focused 1-year program for JEE Main with intensive practice and mock tests.',
    image: '/images/courses/jee-main.jpg',
    instructor: 'Prof. Sunita Rao',
    duration: '1 Year',
    level: 'Advanced' as const,
    price: 120000,
    originalPrice: 150000,
    rating: 4.8,
    studentsCount: 3200,
    category: 'JEE',
  },
  {
    title: 'NEET Medical Program',
    description: 'Complete NEET preparation with biology focus, daily practice problems, and mock tests.',
    image: '/images/courses/neet.jpg',
    instructor: 'Dr. Priya Sharma',
    duration: '2 Years',
    level: 'Advanced' as const,
    price: 160000,
    originalPrice: 195000,
    rating: 4.8,
    studentsCount: 3200,
    category: 'NEET',
  },
  {
    title: 'NEET Crash Course',
    description: 'Intensive 6-month crash course for NEET with high-yield topics and test series.',
    image: '/images/courses/neet-crash.jpg',
    instructor: 'Dr. Priya Sharma',
    duration: '6 Months',
    level: 'Advanced' as const,
    price: 85000,
    originalPrice: 110000,
    rating: 4.7,
    studentsCount: 1800,
    category: 'NEET',
  },
  {
    title: 'Foundation Course (Class 9-10)',
    description: 'Strong foundation in Science & Math for Olympiads, NTSE, and early JEE/NEET preparation.',
    image: '/images/courses/foundation.jpg',
    instructor: 'Prof. Amit Singh',
    duration: '1 Year',
    level: 'Beginner' as const,
    price: 75000,
    originalPrice: 90000,
    rating: 4.7,
    studentsCount: 1800,
    category: 'Foundation',
  },
  {
    title: 'Foundation Course (Class 11-12)',
    description: 'Bridge course for Class 11-12 students transitioning to JEE/NEET preparation.',
    image: '/images/courses/foundation-bridge.jpg',
    instructor: 'Prof. Amit Singh',
    duration: '1 Year',
    level: 'Intermediate' as const,
    price: 95000,
    originalPrice: 120000,
    rating: 4.6,
    studentsCount: 1200,
    category: 'Foundation',
  },
  {
    title: 'Olympiad Excellence Program',
    description: 'Specialized training for NTSE, KVPY, and International Olympiads in Science & Math.',
    image: '/images/courses/olympiad.jpg',
    instructor: 'Prof. Rajesh Kumar',
    duration: '1 Year',
    level: 'Advanced' as const,
    price: 65000,
    originalPrice: 80000,
    rating: 4.9,
    studentsCount: 800,
    category: 'Olympiads',
  },
  {
    title: 'Board + JEE/NEET Integrated',
    description: 'Integrated program covering board exams and competitive preparation simultaneously.',
    image: '/images/courses/integrated.jpg',
    instructor: 'Prof. Sunita Rao',
    duration: '2 Years',
    level: 'Intermediate' as const,
    price: 220000,
    originalPrice: 270000,
    rating: 4.8,
    studentsCount: 1500,
    category: 'Integrated',
  },
];

const categories = ['All', 'JEE', 'NEET', 'Foundation', 'Olympiads', 'Integrated'];

export default function CoursesPage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="md" className="mb-4">
                Our Courses
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                Programs Designed for Your Success
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Choose from our comprehensive range of courses tailored for JEE, NEET, Foundation, and Olympiad preparation.
              </Paragraph>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Category Filter */}
      <SectionWrapper size="sm">
        <Container>
          <FadeIn direction="up">
            <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Course categories">
              {categories.map((category, index) => (
                <button
                  key={category}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    index === 0
                      ? 'bg-primary-600 text-white shadow-elevation-2'
                      : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-primary-50 dark:hover:bg-primary-950/50 hover:text-primary-600 dark:hover:text-primary-400 border border-neutral-200 dark:border-neutral-700'
                  }`}
                  aria-pressed={index === 0}
                >
                  {category}
                </button>
              ))}
            </div>
          </FadeIn>
        </Container>
      </SectionWrapper>

      {/* Courses Grid */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allCourses.map((course, index) => (
              <FadeIn key={course.title} direction="up" delay={index * 0.05}>
                <CourseCard {...course} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Course Features */}
      <SectionWrapper size="lg">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn direction="up">
              <Badge variant="primary" size="md" className="mb-4">
                What You Get
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Heading size="display-md" weight="bold" className="mb-4">
                Comprehensive Learning Experience
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Paragraph size="lg" color="secondary" className="max-w-2xl mx-auto">
                Every course includes premium features to ensure your complete preparation.
              </Paragraph>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FadeIn direction="up" delay={0.1}>
              <Card variant="interactive" padding="lg" className="h-full text-center">
                <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-950/50 flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4">
                  <Monitor className="w-7 h-7" />
                </div>
                <Heading size="h4" weight="semibold" className="mb-2">Live Classes</Heading>
                <Paragraph color="tertiary">Interactive live sessions with expert faculty</Paragraph>
              </Card>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Card variant="interactive" padding="lg" className="h-full text-center">
                <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-950/50 flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4">
                  <BookOpen className="w-7 h-7" />
                </div>
                <Heading size="h4" weight="semibold" className="mb-2">Study Material</Heading>
                <Paragraph color="tertiary">Comprehensive notes, books, and digital resources</Paragraph>
              </Card>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Card variant="interactive" padding="lg" className="h-full text-center">
                <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-950/50 flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <Heading size="h4" weight="semibold" className="mb-2">Test Series</Heading>
                <Paragraph color="tertiary">Regular mock tests with detailed analysis</Paragraph>
              </Card>
            </FadeIn>
            <FadeIn direction="up" delay={0.4}>
              <Card variant="interactive" padding="lg" className="h-full text-center">
                <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-950/50 flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <Heading size="h4" weight="semibold" className="mb-2">Doubt Support</Heading>
                <Paragraph color="tertiary">24/7 doubt resolution and mentoring</Paragraph>
              </Card>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn direction="up">
              <Heading size="display-md" weight="bold" color="inverse" className="mb-6">
                Still Confused About Which Course to Choose?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90">
                Book a free counselling session with our experts to find the perfect course for you.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" asChild className="w-full sm:w-auto">
                <Link href="/admission">Book Free Counselling</Link>
              </Button>
              <Button size="xl" variant="outline" asChild className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}