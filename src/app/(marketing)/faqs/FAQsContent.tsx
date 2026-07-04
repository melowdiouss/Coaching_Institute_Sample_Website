'use client';

import React from 'react';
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
  Search,
  ChevronDown,
} from 'lucide-react';

interface FAQsContentProps {
  faqCategories: Array<{ id: string; label: string; icon: string }>;
  faqs: Array<{ category: string; question: string; answer: string }>;
}

export function FAQsContent({ faqCategories, faqs }: FAQsContentProps) {
  const [activeCategory, setActiveCategory] = React.useState('general');

  const filteredFAQs = faqs.filter(faq => faq.category === activeCategory);

  return (
    <>
      {/* Category Filter */}
      <SectionWrapper size="sm">
        <Container>
          <FadeIn direction="up">
            <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="FAQ categories">
              {faqCategories.map((cat, index) => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  aria-controls={`${cat.id}-panel`}
                  id={`${cat.id}-tab`}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                    activeCategory === cat.id
                      ? 'bg-primary-600 text-white shadow-elevation-2'
                      : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-primary-50 dark:hover:bg-primary-950/50 hover:text-primary-600 dark:hover:text-primary-400 border border-neutral-200 dark:border-neutral-700'
                  }`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span>{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>
          </FadeIn>
        </Container>
      </SectionWrapper>

      {/* FAQs */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4" role="tabpanel" id={`${activeCategory}-panel`} aria-labelledby={`${activeCategory}-tab`}>
              {filteredFAQs.map((faq, index) => (
                <FadeIn key={faq.question} direction="up" delay={index * 0.05}>
                  <details className="group bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                      <Heading size="h5" weight="semibold" className="pr-4">
                        {faq.question}
                      </Heading>
                      <ChevronDown className="w-5 h-5 text-neutral-400 group-open:rotate-180 transition-transform duration-200 flex-shrink-0" />
                    </summary>
                    <div className="px-6 pb-6 pt-0">
                      <Paragraph color="tertiary">{faq.answer}</Paragraph>
                    </div>
                  </details>
                </FadeIn>
              ))}
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Still have questions? */}
      <SectionWrapper size="lg">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn direction="up">
              <Heading size="display-md" weight="bold" className="mb-4">
                Still Have Questions?
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="lg" color="secondary" className="mb-8 max-w-2xl mx-auto">
                Can't find what you're looking for? Our admissions team is here to help.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="primary" asChild className="w-full sm:w-auto">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button size="xl" variant="outline" asChild className="w-full sm:w-auto">
                <Link href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </Link>
              </Button>
              <Button size="xl" variant="ghost" asChild className="w-full sm:w-auto">
                <Link href="/admission">Book Free Counselling</Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}