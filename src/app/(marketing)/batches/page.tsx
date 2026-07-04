import { Metadata } from 'next';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { Card } from '@/components/atoms/Card';
import { BatchCard } from '@/components/molecules/Card';
import { FormField, SelectField } from '@/components/molecules/FormField';
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import {
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Grid,
  List,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Available Batches',
  description: 'Browse upcoming and ongoing batches for JEE, NEET, and Foundation courses. Filter by mode, timing, and category.',
};

const allBatches = [
  {
    courseName: 'JEE Advanced 2025 - Regular Batch',
    faculty: 'Prof. Rajesh Kumar',
    startDate: '2025-01-15',
    endDate: '2025-12-31',
    duration: '12 Months',
    mode: 'Offline' as const,
    timing: '9:00 AM - 1:00 PM',
    seatsAvailable: 45,
    totalSeats: 60,
    fees: 180000,
    status: 'Upcoming' as const,
    category: 'JEE',
  },
  {
    courseName: 'JEE Advanced 2025 - Weekend Batch',
    faculty: 'Prof. Sunita Rao',
    startDate: '2025-01-20',
    endDate: '2025-12-31',
    duration: '12 Months',
    mode: 'Online' as const,
    timing: '6:00 PM - 9:00 PM (Sat-Sun)',
    seatsAvailable: 30,
    totalSeats: 50,
    fees: 150000,
    status: 'Upcoming' as const,
    category: 'JEE',
  },
  {
    courseName: 'JEE Main 2025 - Crash Course',
    faculty: 'Prof. Amit Singh',
    startDate: '2025-02-01',
    endDate: '2025-05-31',
    duration: '4 Months',
    mode: 'Hybrid' as const,
    timing: '4:00 PM - 8:00 PM',
    seatsAvailable: 25,
    totalSeats: 40,
    fees: 85000,
    status: 'Upcoming' as const,
    category: 'JEE',
  },
  {
    courseName: 'NEET 2025 - Regular Batch',
    faculty: 'Dr. Priya Sharma',
    startDate: '2025-01-15',
    endDate: '2025-11-30',
    duration: '11 Months',
    mode: 'Offline' as const,
    timing: '9:00 AM - 1:00 PM',
    seatsAvailable: 40,
    totalSeats: 60,
    fees: 160000,
    status: 'Upcoming' as const,
    category: 'NEET',
  },
  {
    courseName: 'NEET 2025 - Weekend Batch',
    faculty: 'Dr. Priya Sharma',
    startDate: '2025-02-01',
    endDate: '2025-11-30',
    duration: '10 Months',
    mode: 'Online' as const,
    timing: '6:00 PM - 9:00 PM (Sat-Sun)',
    seatsAvailable: 30,
    totalSeats: 50,
    fees: 120000,
    status: 'Upcoming' as const,
    category: 'NEET',
  },
  {
    courseName: 'NEET 2025 - Crash Course',
    faculty: 'Dr. Priya Sharma',
    startDate: '2025-03-01',
    endDate: '2025-06-30',
    duration: '4 Months',
    mode: 'Online' as const,
    timing: '10:00 AM - 2:00 PM',
    seatsAvailable: 20,
    totalSeats: 35,
    fees: 75000,
    status: 'Upcoming' as const,
    category: 'NEET',
  },
  {
    courseName: 'Foundation Class 9 - Evening Batch',
    faculty: 'Prof. Amit Singh',
    startDate: '2025-04-01',
    endDate: '2026-03-31',
    duration: '12 Months',
    mode: 'Hybrid' as const,
    timing: '4:00 PM - 7:00 PM',
    seatsAvailable: 25,
    totalSeats: 40,
    fees: 75000,
    status: 'Ongoing' as const,
    category: 'Foundation',
  },
  {
    courseName: 'Foundation Class 10 - Morning Batch',
    faculty: 'Prof. Amit Singh',
    startDate: '2025-04-01',
    endDate: '2026-03-31',
    duration: '12 Months',
    mode: 'Offline' as const,
    timing: '7:00 AM - 10:00 AM',
    seatsAvailable: 15,
    totalSeats: 30,
    fees: 75000,
    status: 'Ongoing' as const,
    category: 'Foundation',
  },
  {
    courseName: 'Foundation Class 11 - Bridge Course',
    faculty: 'Prof. Sunita Rao',
    startDate: '2025-06-01',
    endDate: '2026-05-31',
    duration: '12 Months',
    mode: 'Online' as const,
    timing: '5:00 PM - 8:00 PM',
    seatsAvailable: 35,
    totalSeats: 50,
    fees: 95000,
    status: 'Upcoming' as const,
    category: 'Foundation',
  },
  {
    courseName: 'Olympiad Excellence - Weekend',
    faculty: 'Prof. Rajesh Kumar',
    startDate: '2025-07-01',
    endDate: '2026-06-30',
    duration: '12 Months',
    mode: 'Online' as const,
    timing: '10:00 AM - 1:00 PM (Sat-Sun)',
    seatsAvailable: 20,
    totalSeats: 30,
    fees: 65000,
    status: 'Upcoming' as const,
    category: 'Olympiads',
  },
  {
    courseName: 'Board + JEE Integrated - Regular',
    faculty: 'Prof. Sunita Rao',
    startDate: '2025-04-01',
    endDate: '2027-03-31',
    duration: '24 Months',
    mode: 'Offline' as const,
    timing: '8:00 AM - 2:00 PM',
    seatsAvailable: 10,
    totalSeats: 25,
    fees: 220000,
    status: 'Ongoing' as const,
    category: 'Integrated',
  },
  {
    courseName: 'Board + NEET Integrated - Regular',
    faculty: 'Dr. Priya Sharma',
    startDate: '2025-04-01',
    endDate: '2027-03-31',
    duration: '24 Months',
    mode: 'Hybrid' as const,
    timing: '8:00 AM - 2:00 PM',
    seatsAvailable: 12,
    totalSeats: 25,
    fees: 210000,
    status: 'Ongoing' as const,
    category: 'Integrated',
  },
];

const categories = ['All', 'JEE', 'NEET', 'Foundation', 'Olympiads', 'Integrated'];
const modes = ['All', 'Online', 'Offline', 'Hybrid'];
const statuses = ['All', 'Upcoming', 'Ongoing', 'Completed'];

export default function BatchesPage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="md" className="mb-4">
                Available Batches
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                Find Your Perfect Batch
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Browse 50+ batches across JEE, NEET, Foundation, and Olympiads. Filter by mode, category, and timing.
              </Paragraph>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Filters Section */}
      <SectionWrapper size="sm">
        <Container>
          <FadeIn direction="up">
            <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 lg:p-8 shadow-elevation-1">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                {/* Search */}
                <div className="lg:col-span-2">
                  <FormField
                    label="Search Batches"
                    placeholder="Search by course name, faculty..."
                    leftIcon={<Search className="w-5 h-5" />}
                  />
                </div>
                
                {/* Category Filter */}
                <div>
                  <SelectField
                    label="Category"
                    placeholder="All Categories"
                    options={categories.map(c => ({ value: c, label: c }))}
                  />
                </div>
                
                {/* Mode Filter */}
                <div>
                  <SelectField
                    label="Mode"
                    placeholder="All Modes"
                    options={modes.map(m => ({ value: m, label: m }))}
                  />
                </div>
                
                {/* Status Filter */}
                <div>
                  <SelectField
                    label="Status"
                    placeholder="All Status"
                    options={statuses.map(s => ({ value: s, label: s }))}
                  />
                </div>
              </div>
              
              {/* Active Filters & Sort */}
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">Active filters:</span>
                  <Badge variant="outline" size="sm" className="gap-1">
                    JEE
                    <button className="ml-1 hover:text-error-500" aria-label="Remove JEE filter">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                  <Badge variant="outline" size="sm" className="gap-1">
                    Online
                    <button className="ml-1 hover:text-error-500" aria-label="Remove Online filter">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                  <button className="text-sm text-primary-600 dark:text-primary-400 hover:underline">Clear all</button>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">Sort by:</span>
                  <SelectField
                    placeholder="Start Date"
                    options={[
                      { value: 'startDate', label: 'Start Date' },
                      { value: 'fees', label: 'Fees (Low to High)' },
                      { value: 'fees-desc', label: 'Fees (High to Low)' },
                      { value: 'seats', label: 'Seats Available' },
                    ]}
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </SectionWrapper>

      {/* Results Summary */}
      <SectionWrapper size="sm">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <FadeIn direction="up">
              <p className="text-neutral-600 dark:text-neutral-400">
                Showing <span className="font-semibold text-primary-600 dark:text-primary-400">12</span> of <span className="font-semibold text-primary-600 dark:text-primary-400">12</span> batches
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <div className="flex items-center gap-2">
                <span className="text-sm text-neutral-500 dark:text-neutral-400">View:</span>
                <div className="flex bg-neutral-100 dark:bg-neutral-800 rounded-lg p-1">
                  <button className="px-3 py-1.5 rounded-md bg-white dark:bg-neutral-700 shadow-sm text-primary-600 dark:text-primary-400" aria-label="Grid view">
                    <Grid className="w-5 h-5" />
                  </button>
                  <button className="px-3 py-1.5 rounded-md text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300" aria-label="List view">
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Batches Grid */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allBatches.map((batch, index) => (
              <FadeIn key={batch.courseName} direction="up" delay={index * 0.05}>
                <BatchCard {...batch} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Pagination */}
      <SectionWrapper size="sm">
        <Container>
          <FadeIn direction="up">
            <nav className="flex items-center justify-center gap-2" aria-label="Pagination">
              <button className="px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed" disabled aria-label="Previous page">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-lg bg-primary-600 text-white font-medium" aria-label="Page 1, current page">1</button>
              <button className="w-10 h-10 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800" aria-label="Page 2">2</button>
              <button className="w-10 h-10 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800" aria-label="Page 3">3</button>
              <span className="px-2 text-neutral-400">...</span>
              <button className="w-10 h-10 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800" aria-label="Page 5">5</button>
              <button className="px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800" aria-label="Next page">
                <ChevronRight className="w-5 h-5" />
              </button>
            </nav>
          </FadeIn>
        </Container>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn direction="up">
              <Heading size="display-md" weight="bold" color="inverse" className="mb-6">
                Didn't Find a Suitable Batch?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90">
                We can notify you when new batches open or help you with a custom schedule.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" asChild className="w-full sm:w-auto">
                <Link href="/contact">Request New Batch</Link>
              </Button>
              <Button size="xl" variant="outline" asChild className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                <Link href="/admission">Get Counselling</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}