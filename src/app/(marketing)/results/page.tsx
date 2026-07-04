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
import { SectionHeader } from '@/components/molecules/SectionHeader';
import Link from 'next/link';
import {
  Trophy,
  FlaskConical,
  Ruler,
  Atom,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Results & Achievements',
  description: 'View EduPrime\'s outstanding results in JEE Advanced, JEE Main, NEET, and Olympiads. 94% selection rate with top ranks.',
};

const results = [
  {
    year: '2024',
    jeeAdvanced: { top100: 12, top500: 45, top1000: 89, qualified: 1200 },
    jeeMain: { top100: 8, top500: 35, top1000: 78, percentile99: 245 },
    neet: { top100: 5, top500: 28, top1000: 67, qualified: 980 },
    olympiads: { ntse: 15, kvpy: 8, ioqm: 12, inpho: 6 },
  },
  {
    year: '2023',
    jeeAdvanced: { top100: 10, top500: 42, top1000: 85, qualified: 1150 },
    jeeMain: { top100: 6, top500: 32, top1000: 72, percentile99: 220 },
    neet: { top100: 4, top500: 25, top1000: 62, qualified: 920 },
    olympiads: { ntse: 12, kvpy: 6, ioqm: 10, inpho: 5 },
  },
  {
    year: '2022',
    jeeAdvanced: { top100: 8, top500: 38, top1000: 78, qualified: 1080 },
    jeeMain: { top100: 5, top500: 28, top1000: 65, percentile99: 195 },
    neet: { top100: 3, top500: 22, top1000: 55, qualified: 850 },
    olympiads: { ntse: 10, kvpy: 5, ioqm: 8, inpho: 4 },
  },
];

const topRankers = [
  { name: 'Aarav Sharma', rank: 'AIR 3', exam: 'JEE Advanced 2024', course: 'JEE Advanced Program', image: '/images/rankers/aarav.jpg' },
  { name: 'Priya Patel', rank: 'AIR 7', exam: 'NEET 2024', course: 'NEET Medical Program', image: '/images/rankers/priya.jpg' },
  { name: 'Rohan Gupta', rank: 'AIR 12', exam: 'JEE Advanced 2024', course: 'JEE Advanced Program', image: '/images/rankers/rohan.jpg' },
  { name: 'Ananya Singh', rank: 'AIR 15', exam: 'NEET 2024', course: 'NEET Medical Program', image: '/images/rankers/ananya.jpg' },
  { name: 'Arjun Mehta', rank: 'AIR 23', exam: 'JEE Advanced 2024', course: 'JEE Advanced Program', image: '/images/rankers/arjun.jpg' },
  { name: 'Sneha Reddy', rank: 'AIR 31', exam: 'NEET 2024', course: 'NEET Medical Program', image: '/images/rankers/sneha.jpg' },
];

const stats = [
  { label: 'Total Selections 2024', value: 2300, suffix: '+' },
  { label: 'JEE Advanced Top 100', value: 12, suffix: '' },
  { label: 'NEET Top 100', value: 5, suffix: '' },
  { label: 'Selection Rate', value: 94, suffix: '%' },
];

export default function ResultsPage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="md" className="mb-4">
                Results 2024
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                Outstanding Results Year After Year
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                94% selection rate, 12 students in JEE Advanced Top 100, and 5 in NEET Top 100. Our results speak for themselves.
              </Paragraph>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Key Stats */}
      <SectionWrapper size="lg">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <FadeIn key={stat.label} direction="up" delay={index * 0.1} className="text-center">
                <CountUp end={stat.value} duration={2} className="text-4xl md:text-5xl font-extrabold text-primary-600 dark:text-primary-400 mb-2">
                  {stat.suffix && <span className="text-2xl md:text-3xl font-medium">{stat.suffix}</span>}
                </CountUp>
                <Paragraph size="lg" color="tertiary">{stat.label}</Paragraph>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Year-wise Results */}
      <SectionWrapper size="lg">
        <Container>
          <SectionHeader
            badgeText="Year-wise Performance"
            title="Consistent Excellence Across Years"
            description="Our results have consistently improved year over year, reflecting our commitment to excellence."
            centered
          />
          <FadeIn direction="up" delay={0.2}>
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800">
                    <th className="px-4 pb-3 font-semibold text-neutral-900 dark:text-neutral-50">Year</th>
                    <th className="px-4 pb-3 font-semibold text-neutral-900 dark:text-neutral-50 text-center">JEE Adv Top 100</th>
                    <th className="px-4 pb-3 font-semibold text-neutral-900 dark:text-neutral-50 text-center">JEE Adv Top 500</th>
                    <th className="px-4 pb-3 font-semibold text-neutral-900 dark:text-neutral-50 text-center">JEE Adv Qualified</th>
                    <th className="px-4 pb-3 font-semibold text-neutral-900 dark:text-neutral-50 text-center">NEET Top 100</th>
                    <th className="px-4 pb-3 font-semibold text-neutral-900 dark:text-neutral-50 text-center">NEET Qualified</th>
                    <th className="px-4 pb-3 font-semibold text-neutral-900 dark:text-neutral-50 text-center">Olympiad Medals</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                  {results.map((result, index) => (
                    <tr key={result.year} className="hover:bg-neutral-50 dark:hover:bg-neutral-900/50">
                      <td className="px-4 py-4 font-semibold text-neutral-900 dark:text-neutral-50">{result.year}</td>
                      <td className="px-4 py-4 text-center text-primary-600 dark:text-primary-400 font-bold">{result.jeeAdvanced.top100}</td>
                      <td className="px-4 py-4 text-center text-neutral-700 dark:text-neutral-300">{result.jeeAdvanced.top500}</td>
                      <td className="px-4 py-4 text-center text-success-600 dark:text-success-400 font-medium">{result.jeeAdvanced.qualified}</td>
                      <td className="px-4 py-4 text-center text-secondary-600 dark:text-secondary-400 font-bold">{result.neet.top100}</td>
                      <td className="px-4 py-4 text-center text-neutral-700 dark:text-neutral-300">{result.neet.qualified}</td>
                      <td className="px-4 py-4 text-center text-warning-600 dark:text-warning-400 font-medium">{result.olympiads.ntse + result.olympiads.kvpy + result.olympiads.ioqm + result.olympiads.inpho}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </Container>
      </SectionWrapper>

      {/* Top Rankers */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <SectionHeader
            badgeText="Top Rankers 2024"
            title="Meet Our Stars"
            description="Our students consistently secure top ranks in the most competitive exams in India."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {topRankers.map((ranker, index) => (
              <FadeIn key={ranker.name} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 flex items-center justify-center mx-auto mb-4 overflow-hidden">
                    <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                      {ranker.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="inline-block bg-primary-100 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                    {ranker.rank}
                  </div>
                  <Heading size="h4" weight="bold" align="center" className="mb-1">
                    {ranker.name}
                  </Heading>
                  <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-2 text-center">{ranker.exam}</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 text-center">{ranker.course}</p>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/testimonials">Read Journey →</Link>
                  </Button>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Olympiad Achievements */}
      <SectionWrapper size="lg">
        <Container>
          <SectionHeader
            badgeText="Olympiad Achievements"
            title="Excellence Beyond JEE & NEET"
            description="Our students excel in national and international olympiads, showcasing deep conceptual understanding."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'NTSE Scholars', value: '15+', year: '2024', icon: Trophy, color: 'warning' },
              { title: 'KVPY Fellows', value: '8+', year: '2024', icon: FlaskConical, color: 'primary' },
              { title: 'IOQM Qualifiers', value: '12+', year: '2024', icon: Ruler, color: 'secondary' },
              { title: 'INPhO/INChO', value: '6+', year: '2024', icon: Atom, color: 'success' },
            ].map((achievement, index) => (
              <FadeIn key={achievement.title} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full text-center">
                  <div className="flex justify-center mb-4 text-primary-600 dark:text-primary-400">
                    <achievement.icon className="w-10 h-10" aria-hidden="true" />
                  </div>
                  <div className={`text-4xl md:text-5xl font-extrabold text-${achievement.color}-600 dark:text-${achievement.color}-400 mb-2`}>{achievement.value}</div>
                  <Heading size="h4" weight="semibold" align="center" className="mb-1">{achievement.title}</Heading>
                  <Paragraph size="sm" color="tertiary" align="center">{achievement.year}</Paragraph>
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
                Want to Be Our Next Topper?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90">
                Join the league of achievers. Admissions open for 2025-26 session.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" asChild className="w-full sm:w-auto">
                <Link href="/admission">Start Your Journey</Link>
              </Button>
              <Button size="xl" variant="outline" asChild className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                <Link href="/batches">View Batches</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}