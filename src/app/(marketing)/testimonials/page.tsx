import { Metadata } from 'next';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { Card } from '@/components/atoms/Card';
import { FadeIn } from '@/components/animations/FadeIn';
import { RatingStars } from '@/components/molecules/RatingStars';
import { Avatar } from '@/components/atoms/Avatar';
import Link from 'next/link';
import {
  Play,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Student Testimonials',
  description: 'Read success stories from EduPrime students who cracked JEE, NEET, and Olympiads. Real experiences, real results.',
};

const testimonials = [
  {
    name: 'Aarav Sharma',
    exam: 'JEE Advanced 2024 - AIR 3',
    course: 'JEE Advanced Program (2 Years)',
    batch: 'Regular Batch 2022-24',
    rating: 5,
    content: 'EduPrime completely transformed my approach to problem-solving. The faculty\'s emphasis on conceptual clarity over rote learning made all the difference. Prof. Rajesh Kumar\'s physics classes were exceptional - he made even the most complex topics feel intuitive. The regular mock tests and detailed analysis helped me identify my weak areas early. The doubt support system was incredible - I could get my questions answered even at midnight!',
    image: '/images/testimonials/aarav.jpg',
  },
  {
    name: 'Priya Patel',
    exam: 'NEET 2024 - AIR 7',
    course: 'NEET Medical Program (2 Years)',
    batch: 'Regular Batch 2022-24',
    rating: 5,
    content: 'Coming from a small town, I was nervous about competing with city students. But EduPrime\'s online platform made quality education accessible. Dr. Priya Sharma\'s biology classes were a game-changer - her diagrams and mnemonics made memorization so much easier. The daily practice problems (DPPs) kept me consistent. The test series was exactly like the real NEET - I felt confident walking into the exam hall.',
    image: '/images/testimonials/priya.jpg',
  },
  {
    name: 'Rohan Gupta',
    exam: 'JEE Advanced 2024 - AIR 12',
    course: 'JEE Advanced Program (2 Years)',
    batch: 'Weekend Batch 2022-24',
    rating: 5,
    content: 'As a working professional\'s son, I needed flexibility. The weekend batch was perfect - I could attend school during the week and focus on JEE prep on weekends. Prof. Sunita Rao\'s mathematics teaching style is unique - she connects every concept to real-world applications. The recorded lectures were a lifesaver for revision. The All India Rank predictor was surprisingly accurate!',
    image: '/images/testimonials/rohan.jpg',
  },
  {
    name: 'Ananya Singh',
    exam: 'NEET 2024 - AIR 15',
    course: 'NEET Medical Program (2 Years)',
    batch: 'Online Batch 2022-24',
    rating: 5,
    content: 'I was skeptical about online coaching initially, but EduPrime proved me wrong. The live classes were interactive - we could ask doubts in real-time. The doubt resolution team was incredibly responsive. The study material was comprehensive yet concise - perfect for last-minute revision. The parent-teacher meetings kept my parents informed and involved in my journey.',
    image: '/images/testimonials/ananya.jpg',
  },
  {
    name: 'Arjun Mehta',
    exam: 'JEE Advanced 2024 - AIR 23',
    course: 'JEE Advanced Program (2 Years)',
    batch: 'Regular Batch 2022-24',
    rating: 5,
    content: 'The peer learning environment at EduPrime is unmatched. Studying with 50 other motivated students pushed me to do better every day. The faculty\'s open-door policy meant I could walk into any teacher\'s cabin for doubts. The library and study rooms were open till late. The monthly parent updates kept my family stress-free. I made lifelong friends here!',
    image: '/images/testimonials/arjun.jpg',
  },
  {
    name: 'Sneha Reddy',
    exam: 'NEET 2024 - AIR 31',
    course: 'NEET Medical Program (2 Years)',
    batch: 'Hybrid Batch 2022-24',
    rating: 5,
    content: 'The hybrid model gave me the best of both worlds - offline classes for lab work and difficult topics, online for theory and revision. The biology practical sessions were excellent. The test series analysis was detailed - I knew exactly which topics to focus on. The scholarship I received (Early Bird + Merit) made it financially feasible for my family.',
    image: '/images/testimonials/sneha.jpg',
  },
  {
    name: 'Vikram Joshi',
    exam: 'JEE Advanced 2024 - AIR 45',
    course: 'JEE Advanced Program (2 Years)',
    batch: 'Regular Batch 2022-24',
    rating: 5,
    content: 'Prof. Amit Singh\'s organic chemistry classes were legendary. He taught reaction mechanisms like storytelling - I never had to memorize reactions. The daily practice problems (DPPs) built my speed and accuracy. The error analysis after every test was eye-opening - I learned more from my mistakes than my successes. The motivational sessions kept us going during tough times.',
    image: '/images/testimonials/vikram.jpg',
  },
  {
    name: 'Kavya Nair',
    exam: 'NEET 2024 - AIR 52',
    course: 'NEET Medical Program (2 Years)',
    batch: 'Weekend Batch 2022-24',
    rating: 5,
    content: 'Balancing board exams and NEET prep seemed impossible until I joined EduPrime. The integrated program covered both seamlessly. The faculty understood the pressure we were under and provided emotional support too. The meditation sessions before exams helped with anxiety. The alumni network is strong - seniors guided us on college selection and counseling.',
    image: '/images/testimonials/kavya.jpg',
  },
];

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="md" className="mb-4">
                Student Success Stories
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                Real Students, Real Results
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Hear from our students who turned their dreams into reality. 15,000+ success stories and counting.
              </Paragraph>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Testimonials Grid */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.name} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar
                      fallback={testimonial.name}
                      size="lg"
                      src={testimonial.image}
                      alt={testimonial.name}
                    />
                    <div>
                      <p className="font-semibold text-neutral-900 dark:text-neutral-50">{testimonial.name}</p>
                      <p className="text-sm text-primary-600 dark:text-primary-400">{testimonial.exam}</p>
                    </div>
                  </div>
                  <RatingStars rating={testimonial.rating} size="sm" showValue className="mb-4" />
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">{testimonial.course}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-500 mb-4">{testimonial.batch}</p>
                  <Paragraph color="tertiary" className="flex-1 mb-6">{testimonial.content}</Paragraph>
                  <Button variant="ghost" size="sm" asChild className="w-full">
                    <Link href="/results">View Results →</Link>
                  </Button>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Video Testimonials */}
      <SectionWrapper size="lg">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn direction="up">
              <Badge variant="primary" size="md" className="mb-4">
                Video Testimonials
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Heading size="display-md" weight="bold" className="mb-4">
                Watch Their Journey
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Paragraph size="lg" color="secondary" className="max-w-2xl mx-auto">
                Watch our students share their experiences in their own words.
              </Paragraph>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Aarav Sharma - JEE Advanced AIR 3', duration: '8:32', thumbnail: '/images/video/aarav.jpg' },
              { title: 'Priya Patel - NEET AIR 7', duration: '7:45', thumbnail: '/images/video/priya.jpg' },
              { title: 'Rohan Gupta - JEE Advanced AIR 12', duration: '9:15', thumbnail: '/images/video/rohan.jpg' },
              { title: 'Ananya Singh - NEET AIR 15', duration: '8:20', thumbnail: '/images/video/ananya.jpg' },
              { title: 'Arjun Mehta - JEE Advanced AIR 23', duration: '7:55', thumbnail: '/images/video/arjun.jpg' },
              { title: 'Sneha Reddy - NEET AIR 31', duration: '8:10', thumbnail: '/images/video/sneha.jpg' },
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
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">{video.duration}</p>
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

      {/* Parent Testimonials */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn direction="up">
              <Badge variant="primary" size="md" className="mb-4">
                Parents Speak
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Heading size="display-md" weight="bold" className="mb-4">
                Trusted by Parents Across India
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Paragraph size="lg" color="secondary" className="max-w-2xl mx-auto">
                Parents share their experience of watching their children grow and succeed with EduPrime.
              </Paragraph>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Mr. & Mrs. Sharma',
                child: 'Aarav Sharma (JEE AIR 3)',
                content: 'We were worried about sending our son to a big city for coaching. But EduPrime\'s transparent communication, regular progress reports, and parent-teacher meetings kept us informed and reassured. The faculty\'s dedication is visible in every interaction.',
                rating: 5,
              },
              {
                name: 'Mr. Patel',
                child: 'Priya Patel (NEET AIR 7)',
                content: 'As a single parent, I couldn\'t afford expensive coaching. EduPrime\'s scholarship program and EMI options made it possible. The online platform meant Priya could study from home safely. The results speak for themselves.',
                rating: 5,
              },
              {
                name: 'Mrs. Gupta',
                child: 'Rohan Gupta (JEE AIR 12)',
                content: 'The weekend batch was a blessing for us. Rohan could focus on school during the week and JEE prep on weekends without burnout. The faculty\'s personal attention to each student is remarkable. We\'re grateful to the entire EduPrime team.',
                rating: 5,
              },
            ].map((parent, index) => (
              <FadeIn key={parent.name} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar fallback={parent.name} size="lg" />
                    <div>
                      <p className="font-semibold text-neutral-900 dark:text-neutral-50">{parent.name}</p>
                      <p className="text-sm text-primary-600 dark:text-primary-400">{parent.child}</p>
                    </div>
                  </div>
                  <RatingStars rating={parent.rating} size="sm" className="mb-4" />
                  <Paragraph color="tertiary" className="mb-4">{parent.content}</Paragraph>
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
                Ready to Write Your Success Story?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90">
                Join thousands of students and parents who trust EduPrime for their future.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" asChild className="w-full sm:w-auto">
                <Link href="/admission">Start Your Journey</Link>
              </Button>
              <Button size="xl" variant="outline" asChild className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                <Link href="/contact">Talk to Our Counsellors</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}