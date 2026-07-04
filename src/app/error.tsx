'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { Button } from '@/components/atoms/Button';
import { FadeIn } from '@/components/animations/FadeIn';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <>
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-md mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <div className="text-9xl font-extrabold text-white/20 mb-4">⚠️</div>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-4">
                Something Went Wrong
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90">
                We apologize for the inconvenience. An unexpected error occurred.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.4} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" onClick={reset} className="w-full sm:w-auto">
                Try Again
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                <Link href="/">Go Home</Link>
              </Button>
            </FadeIn>
            {process.env.NODE_ENV === 'development' && (
              <FadeIn direction="up" delay={0.5}>
                <details className="mt-8 text-left max-w-md mx-auto">
                  <summary className="cursor-pointer text-white/70 hover:text-white mb-2">
                    Error Details (Development)
                  </summary>
                  <pre className="bg-neutral-900/50 p-4 rounded-lg text-xs text-neutral-300 overflow-auto max-h-64">
                    {error.message}
                    {error.digest && `\nDigest: ${error.digest}`}
                    {error.stack && `\nStack: ${error.stack}`}
                  </pre>
                </details>
              </FadeIn>
            )}
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto">
            <FadeIn direction="up" delay={0.1}>
              <Heading size="h3" weight="bold" className="mb-6 text-center">
                Need Help?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Contact Support', href: '/contact', icon: '📞' },
                  { label: 'Chat on WhatsApp', href: 'https://wa.me/919876543210', icon: '💬', external: true },
                  { label: 'Email Us', href: 'mailto:support@eduprime.in', icon: '📧', external: true },
                ].map((item, index) => (
                  <FadeIn key={item.href} direction="up" delay={index * 0.05}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="flex flex-col items-center gap-2 p-6 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-primary-500 dark:hover:border-primary-500 transition-colors"
                    >
                      <span className="text-3xl">{item.icon}</span>
                      <span className="font-medium text-neutral-900 dark:text-neutral-50">{item.label}</span>
                    </a>
                  </FadeIn>
                ))}
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}