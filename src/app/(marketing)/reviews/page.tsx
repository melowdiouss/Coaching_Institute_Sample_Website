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
  CheckCircle,
  ThumbsUp,
  Share2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Student Reviews',
  description: 'Read authentic reviews from EduPrime students and parents. 4.8/5 average rating from 5000+ reviews.',
};

const reviews = [
  {
    name: 'Aarav Sharma',
    exam: 'JEE Advanced 2024 - AIR 3',
    course: 'JEE Advanced Program',
    batch: 'Regular 2022-24',
    rating: 5,
    date: '2024-06-15',
    content: 'Best decision of my life. The faculty is exceptional, especially Prof. Rajesh Kumar for Physics. The test series is exactly like the real exam. Doubt support is available 24/7. Highly recommended!',
    verified: true,
    helpful: 234,
  },
  {
    name: 'Priya Patel',
    exam: 'NEET 2024 - AIR 7',
    course: 'NEET Medical Program',
    batch: 'Regular 2022-24',
    rating: 5,
    date: '2024-06-10',
    content: 'Coming from a small town, online classes were a blessing. Dr. Priya Sharma\'s biology is amazing. The DPPs kept me consistent. Test series was exactly like NEET. Got AIR 7!',
    verified: true,
    helpful: 189,
  },
  {
    name: 'Rohan Gupta',
    exam: 'JEE Advanced 2024 - AIR 12',
    course: 'JEE Advanced Program',
    batch: 'Weekend 2022-24',
    rating: 5,
    date: '2024-06-08',
    content: 'Weekend batch was perfect for me. Prof. Sunita Rao\'s math teaching is unique. Recorded lectures helped with revision. Rank predictor was accurate. Great experience overall.',
    verified: true,
    helpful: 156,
  },
  {
    name: 'Ananya Singh',
    exam: 'NEET 2024 - AIR 15',
    course: 'NEET Medical Program',
    batch: 'Online 2022-24',
    rating: 5,
    date: '2024-06-05',
    content: 'Was skeptical about online coaching but proved wrong. Live classes are interactive. Doubt team is super responsive. Study material is concise. Parent meetings kept my parents informed.',
    verified: true,
    helpful: 134,
  },
  {
    name: 'Arjun Mehta',
    exam: 'JEE Advanced 2024 - AIR 23',
    course: 'JEE Advanced Program',
    batch: 'Regular 2022-24',
    rating: 5,
    date: '2024-06-01',
    content: 'Peer learning environment is unmatched. Faculty open-door policy. Library open late. Monthly parent updates. Made lifelong friends. Prof. Amit Singh\'s organic chemistry is legendary.',
    verified: true,
    helpful: 112,
  },
  {
    name: 'Sneha Reddy',
    exam: 'NEET 2024 - AIR 31',
    course: 'NEET Medical Program',
    batch: 'Hybrid 2022-24',
    rating: 5,
    date: '2024-05-28',
    content: 'Hybrid model is best of both worlds. Biology practicals excellent. Test analysis detailed. Scholarship (Early Bird + Merit) helped financially. Biology practicals were excellent.',
    verified: true,
    helpful: 98,
  },
  {
    name: 'Vikram Joshi',
    exam: 'JEE Advanced 2024 - AIR 45',
    course: 'JEE Advanced Program',
    batch: 'Regular 2022-24',
    rating: 4,
    date: '2024-05-25',
    content: 'Prof. Amit Singh\'s organic chemistry is storytelling. DPPs built speed. Error analysis eye-opening. Motivational sessions helped during tough times. Only wish: more weekend doubt sessions.',
    verified: true,
    helpful: 87,
  },
  {
    name: 'Kavya Nair',
    exam: 'NEET 2024 - AIR 52',
    course: 'NEET Medical Program',
    batch: 'Weekend 2022-24',
    rating: 5,
    date: '2024-05-20',
    content: 'Balancing boards and NEET was impossible until EduPrime. Integrated program covered both. Faculty provided emotional support. Meditation sessions helped anxiety. Alumni network strong.',
    verified: true,
    helpful: 76,
  },
  {
    name: 'Rahul Verma',
    exam: 'JEE Main 2024 - 99.97 %ile',
    course: 'JEE Main Program',
    batch: 'Crash Course 2024',
    rating: 4,
    date: '2024-05-15',
    content: 'Crash course was intense but worth it. Covered all high-yield topics. Mock tests were exactly like JEE Main. Got 99.97 percentile. Only 6 months prep. Great for last-minute prep.',
    verified: true,
    helpful: 65,
  },
  {
    name: 'Meera Krishnan',
    exam: 'NEET 2024 - 680/720',
    course: 'NEET Crash Course',
    batch: 'Crash Course 2024',
    rating: 5,
    date: '2024-05-10',
    content: 'Best crash course ever. Covered all NCERT thoroughly. Daily tests kept me on track. Biology diagrams and mnemonics were lifesavers. Got 680/720 in just 4 months!',
    verified: true,
    helpful: 54,
  },
];

const ratingDistribution = [
  { stars: 5, count: 3200, percentage: 64 },
  { stars: 4, count: 1200, percentage: 24 },
  { stars: 3, count: 400, percentage: 8 },
  { stars: 2, count: 150, percentage: 3 },
  { stars: 1, count: 50, percentage: 1 },
];

const averageRating = 4.8;
const totalReviews = 5000;

export default function ReviewsPage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="md" className="mb-4">
                Student Reviews
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                4.8/5 Stars from 5000+ Reviews
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Authentic feedback from real students and parents. Transparent, verified, and unfiltered.
              </Paragraph>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Rating Summary */}
      <SectionWrapper size="lg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              <FadeIn direction="left">
                <div className="flex items-baseline justify-center lg:justify-start gap-4 mb-6">
                  <span className="text-6xl md:text-7xl font-extrabold text-primary-600 dark:text-primary-400">{averageRating}</span>
                  <RatingStars rating={averageRating} size="lg" showValue />
                </div>
                <FadeIn direction="left" delay={0.1}>
                  <Paragraph size="xl" color="secondary" className="mb-4 max-w-lg">
                    Based on <span className="font-bold text-primary-600 dark:text-primary-400">{totalReviews.toLocaleString()}+</span> verified reviews
                  </Paragraph>
                </FadeIn>
                <FadeIn direction="left" delay={0.2} className="flex flex-wrap justify-center lg:justify-start gap-4">
                  <Button size="lg" variant="primary" asChild>
                    <a href="#write-review">Write a Review</a>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="/testimonials">Read Testimonials</a>
                  </Button>
                </FadeIn>
              </FadeIn>
            </div>
            <div>
              <FadeIn direction="right">
                <div className="space-y-3">
                  {ratingDistribution.map((item, index) => (
                    <FadeIn key={item.stars} direction="right" delay={index * 0.05}>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400 w-20">
                          <RatingStars rating={item.stars} maxRating={5} size="sm" />
                        </div>
                        <div className="flex-1 h-3 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary-500 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300 w-12 text-right">
                          {item.percentage}%
                        </span>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Reviews List */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <FadeIn direction="up">
                <Badge variant="primary" size="md" className="mb-4">
                  All Reviews
                </Badge>
              </FadeIn>
              <FadeIn direction="up" delay={0.1}>
                <Heading size="display-md" weight="bold" className="mb-4">
                  What Our Students Say
                </Heading>
              </FadeIn>
              <FadeIn direction="up" delay={0.2}>
                <Paragraph size="lg" color="secondary" className="max-w-2xl">
                  Filter by rating, course, or search for specific feedback.
                </Paragraph>
              </FadeIn>
            </div>
            <FadeIn direction="up" delay={0.3}>
              <div className="flex flex-wrap items-center gap-3">
                <select className="px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary-500">
                  <option value="all">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
                <select className="px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary-500">
                  <option value="recent">Most Recent</option>
                  <option value="highest">Highest Rated</option>
                  <option value="lowest">Lowest Rated</option>
                  <option value="helpful">Most Helpful</option>
                </select>
                <input
                  type="search"
                  placeholder="Search reviews..."
                  className="px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary-500 w-64"
                  aria-label="Search reviews"
                />
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Reviews */}
      <SectionWrapper size="lg">
        <Container>
          <div className="space-y-6">
            {reviews.map((review, index) => (
              <FadeIn key={review.name} direction="up" delay={index * 0.05}>
                <Card variant="interactive" padding="lg">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar
                        fallback={review.name}
                        size="lg"
                        src={`/images/reviews/${review.name.toLowerCase().replace(' ', '-')}.jpg`}
                        alt={review.name}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-neutral-900 dark:text-neutral-50">{review.name}</p>
                          {review.verified && (
                            <span className="flex items-center gap-1 text-xs text-primary-600 dark:text-primary-400">
                              <CheckCircle className="w-3 h-3" />
                              Verified
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-primary-600 dark:text-primary-400 font-medium">{review.exam}</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-500">{review.course} • {review.batch}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <RatingStars rating={review.rating} size="sm" showValue />
                      <span className="text-sm text-neutral-500 dark:text-neutral-400">{new Date(review.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                    </div>
                  </div>
                  <Paragraph color="tertiary" className="mb-4">{review.content}</Paragraph>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1 text-sm text-neutral-500 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                      <span>{review.helpful}</span>
                    </button>
                    <button className="flex items-center gap-1 text-sm text-neutral-500 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Load More */}
      <SectionWrapper size="sm">
        <Container>
          <FadeIn direction="up">
            <div className="text-center">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Load More Reviews
              </Button>
              <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
                Showing 10 of 5000+ reviews
              </p>
            </div>
          </FadeIn>
        </Container>
      </SectionWrapper>

      {/* Write a Review */}
      <SectionWrapper variant="gradient" size="lg" id="write-review">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn direction="up">
              <Heading size="display-md" weight="bold" color="inverse" className="mb-6">
                Share Your Experience
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90">
                Your review helps future students make informed decisions. Be honest, be helpful.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Button size="xl" variant="secondary" asChild className="w-full sm:w-auto">
                <a href="/contact">Write a Review</a>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}