import { Metadata } from 'next';
import Link from 'next/link';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { Button } from '@/components/atoms/Button';
import { FadeIn } from '@/components/animations/FadeIn';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist.',
  robots: 'noindex, nofollow',
};

export default function NotFound() {
  return (
    <>
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-md mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <div className="text-9xl font-extrabold text-white/20 mb-4">404</div>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-4">
                Page Not Found
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90">
                Sorry, the page you're looking for doesn't exist or has been moved.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.4} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/">Go Home</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white/10">
                <Link href="/contact">Contact Support</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto">
            <FadeIn direction="up" delay={0.1}>
              <Heading size="h3" weight="bold" className="mb-6 text-center">
                Popular Pages
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Courses', href: '/courses', icon: '📚' },
                  { label: 'Batches', href: '/batches', icon: '📅' },
                  { label: 'Faculty', href: '/faculty', icon: '👨‍🏫' },
                  { label: 'Results', href: '/results', icon: '🏆' },
                  { label: 'Admission', href: '/admission', icon: '📝' },
                  { label: 'Contact', href: '/contact', icon: '📞' },
                  { label: 'Testimonials', href: '/testimonials', icon: '⭐' },
                  { label: 'FAQs', href: '/faqs', icon: '❓' },
                ].map((item, index) => (
                  <FadeIn key={item.href} direction="up" delay={index * 0.05}>
                    <Link
                      href={item.href}
                      className="flex flex-col items-center gap-2 p-6 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-primary-500 dark:hover:border-primary-500 transition-colors"
                    >
                      <span className="text-3xl">{item.icon}</span>
                      <span className="font-medium text-neutral-900 dark:text-neutral-50">{item.label}</span>
                    </Link>
                  </FadeIn>
                ))}
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-md mx-auto text-center">
            <FadeIn direction="up">
              <Heading size="display-md" weight="bold" color="inverse" className="mb-4">
                Still Need Help?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="lg" color="inverse" className="mb-6 opacity-90">
                Can't find what you're looking for? Our support team is here to help.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white/10">
                <a href="mailto:support@eduprime.in">Email Support</a>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}