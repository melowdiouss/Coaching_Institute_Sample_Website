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
import {
  Camera,
  Play,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Explore EduPrime\'s campus, events, student life, and facilities through our photo and video gallery.',
};

const galleryCategories = ['All', 'Campus', 'Events', 'Student Life', 'Facilities', 'Achievements'];

const galleryItems = [
  { category: 'Campus', title: 'Main Campus Building', image: '/images/gallery/campus-main.jpg', description: 'Our state-of-the-art main campus' },
  { category: 'Campus', title: 'Lecture Hall', image: '/images/gallery/lecture-hall.jpg', description: 'Modern lecture halls with smart boards' },
  { category: 'Campus', title: 'Library', image: '/images/gallery/library.jpg', description: 'Well-stocked library with digital resources' },
  { category: 'Facilities', title: 'Physics Lab', image: '/images/gallery/physics-lab.jpg', description: 'Advanced physics laboratory' },
  { category: 'Facilities', title: 'Chemistry Lab', image: '/images/gallery/chemistry-lab.jpg', description: 'Well-equipped chemistry laboratory' },
  { category: 'Facilities', title: 'Biology Lab', image: '/images/gallery/biology-lab.jpg', description: 'Modern biology laboratory' },
  { category: 'Facilities', title: 'Computer Lab', image: '/images/gallery/computer-lab.jpg', description: 'High-speed computer lab for online tests' },
  { category: 'Student Life', title: 'Study Room', image: '/images/gallery/study-room.jpg', description: 'Quiet study rooms open 24/7' },
  { category: 'Student Life', title: 'Cafeteria', image: '/images/gallery/cafeteria.jpg', description: 'Hygienic and spacious cafeteria' },
  { category: 'Student Life', title: 'Common Room', image: '/images/gallery/common-room.jpg', description: 'Relaxation area for students' },
  { category: 'Events', title: 'Annual Fest', image: '/images/gallery/annual-fest.jpg', description: 'Annual cultural festival' },
  { category: 'Events', title: 'Science Exhibition', image: '/images/gallery/science-exhibition.jpg', description: 'Student science projects showcase' },
  { category: 'Events', title: 'Sports Day', image: '/images/gallery/sports-day.jpg', description: 'Annual sports competition' },
  { category: 'Events', title: 'Orientation Day', image: '/images/gallery/orientation.jpg', description: 'Welcome ceremony for new batches' },
  { category: 'Achievements', title: 'Felicitation Ceremony', image: '/images/gallery/felicitation.jpg', description: 'Honoring our top rankers' },
  { category: 'Achievements', title: 'Scholarship Distribution', image: '/images/gallery/scholarship.jpg', description: 'Merit scholarship award ceremony' },
  { category: 'Achievements', title: 'Alumni Meet', image: '/images/gallery/alumni-meet.jpg', description: 'Annual alumni reunion' },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="md" className="mb-4">
                Gallery
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                Moments That Define Us
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Explore our campus, events, student life, and achievements through our curated gallery.
              </Paragraph>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Category Filter */}
      <SectionWrapper size="sm">
        <Container>
          <FadeIn direction="up">
            <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Gallery categories">
              {galleryCategories.map((category, index) => (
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

      {/* Gallery Grid */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryItems.map((item, index) => (
              <FadeIn key={item.title} direction="up" delay={index * 0.05}>
                <Card variant="interactive" padding="none" className="h-full overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 flex items-center justify-center">
                      <Camera className="w-16 h-16 text-primary-500 dark:text-primary-400" aria-hidden="true" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white">
                      <Badge variant="primary" size="sm" className="mb-1">{item.category}</Badge>
                      <p className="font-medium text-sm">{item.title}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">{item.description}</p>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Video Gallery */}
      <SectionWrapper size="lg">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn direction="up">
              <Badge variant="primary" size="md" className="mb-4">
                Video Gallery
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Heading size="display-md" weight="bold" className="mb-4">
                Watch Our Campus Life
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Paragraph size="lg" color="secondary" className="max-w-2xl mx-auto">
                Virtual tours, event highlights, and student interviews.
              </Paragraph>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Campus Virtual Tour', duration: '12:45', category: 'Campus', thumbnail: '/images/video/campus-tour.jpg' },
              { title: 'Annual Fest 2024 Highlights', duration: '8:30', category: 'Events', thumbnail: '/images/video/annual-fest.jpg' },
              { title: 'Student Life at EduPrime', duration: '6:20', category: 'Student Life', thumbnail: '/images/video/student-life.jpg' },
              { title: 'Lab Facilities Walkthrough', duration: '5:45', category: 'Facilities', thumbnail: '/images/video/labs.jpg' },
              { title: 'Felicitation Ceremony 2024', duration: '15:30', category: 'Achievements', thumbnail: '/images/video/felicitation.jpg' },
              { title: 'Alumni Meet 2024', duration: '10:15', category: 'Events', thumbnail: '/images/video/alumni-meet.jpg' },
            ].map((video, index) => (
              <FadeIn key={video.title} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="md" className="h-full">
                  <div className="relative aspect-video rounded-xl bg-neutral-100 dark:bg-neutral-800 overflow-hidden mb-4">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30">
                      <button className="w-16 h-16 rounded-full bg-white/90 dark:bg-neutral-900/90 flex items-center justify-center text-primary-600 dark:text-primary-400 shadow-lg hover:scale-105 transition-transform" aria-label={`Play ${video.title}`}>
                        <Play className="w-6 h-6 ml-1" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" size="xs">{video.category}</Badge>
                    <span className="text-sm text-neutral-500 dark:text-neutral-400">{video.duration}</span>
                  </div>
                  <Heading size="h5" weight="semibold" className="mb-1 line-clamp-1">{video.title}</Heading>
                  <Button variant="outline" size="sm" fullWidth>Watch Now</Button>
                </Card>
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-8">
            <FadeIn direction="up" delay={0.3}>
              <Button variant="outline" size="lg" asChild>
                <Link href="/gallery">View All Videos →</Link>
              </Button>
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
                Want to Experience It Yourself?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90">
                Schedule a campus visit or join our virtual tour to experience EduPrime firsthand.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" asChild className="w-full sm:w-auto">
                <Link href="/contact">Schedule Campus Visit</Link>
              </Button>
              <Button size="xl" variant="outline" asChild className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                <Link href="/admission">Join Virtual Tour</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}