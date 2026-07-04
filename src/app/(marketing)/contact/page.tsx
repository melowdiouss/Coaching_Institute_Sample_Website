import { Metadata } from 'next';
import { SectionWrapper } from '@/components/templates/SectionWrapper';
import { Container } from '@/components/templates/Container';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { Card } from '@/components/atoms/Card';
import { FormField, TextareaField, SelectField } from '@/components/molecules/FormField';
import { FadeIn } from '@/components/animations/FadeIn';
import { SocialIcon } from '@/components/molecules/SocialIcon';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import Link from 'next/link';
import { ContactForm } from './ContactForm';

import {
  Mail,
  Phone,
  MapPin,
  Search,
  ChevronDown,
  MapPin as MapPinIcon,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with EduPrime for admissions, counselling, or any queries. Our team is here to help you.',
};

const contactInfo = [
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Email Us',
    details: [
      'admissions@eduprime.in',
      'support@eduprime.in',
      'careers@eduprime.in',
    ],
    href: 'mailto:admissions@eduprime.in',
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: 'Call Us',
    details: [
      '+91 98765 43210 (Admissions)',
      '+91 98765 43211 (Support)',
      'Mon-Sat: 8 AM - 8 PM',
    ],
    href: 'tel:+919876543210',
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Visit Us',
    details: [
      'EduPrime Headquarters',
      '123 Education Street, Knowledge City',
      'KC 12345, India',
    ],
    href: 'https://maps.google.com',
  },
];

const faqs = [
  {
    question: 'What are the admission requirements?',
    answer: 'Admission requirements vary by course. For JEE/NEET programs, students need to have completed or be appearing for Class 12 with PCM/PCB. Foundation courses require Class 8-10 enrollment. Detailed criteria are available on each course page.',
  },
  {
    question: 'Do you offer scholarships?',
    answer: 'Yes, we offer merit-based scholarships up to 100% fee waiver for top performers in our admission test. Need-based financial aid is also available. Contact our admissions team for details.',
  },
  {
    question: 'Can I switch from online to offline mode?',
    answer: 'Yes, students can switch between online and offline modes subject to seat availability and batch compatibility. A nominal administrative fee may apply.',
  },
  {
    question: 'What is the batch size?',
    answer: 'Our offline batches have 40-60 students for personalized attention. Online batches are capped at 50-80 students. Small group batches (15-20 students) are available for premium programs.',
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn direction="up" delay={0.1}>
              <Badge variant="primary" size="md" className="mb-4">
                Contact Us
              </Badge>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <Heading size="display-lg" weight="extrabold" color="inverse" className="mb-6">
                Get in Touch
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90 max-w-2xl mx-auto">
                Have questions? Our team is here to help. Reach out for admissions, counselling, or any queries.
              </Paragraph>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* Contact Info Cards */}
      <SectionWrapper size="lg">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((info, index) => (
              <FadeIn key={info.title} direction="up" delay={index * 0.1}>
                <Card variant="interactive" padding="lg" className="h-full text-center">
                  <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-950/50 flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4">
                    {info.icon}
                  </div>
                  <Heading size="h4" weight="semibold" align="center" className="mb-4">
                    {info.title}
                  </Heading>
                  <div className="space-y-2 text-neutral-600 dark:text-neutral-400">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-sm">{detail}</p>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="mt-6" asChild>
                    <a href={info.href} target={info.href.startsWith('http') ? '_blank' : undefined} rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                      {info.title === 'Visit Us' ? 'Get Directions' : `Contact via ${info.title.split(' ')[1]}`}
                    </a>
                  </Button>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      {/* Contact Form & Map */}
      <SectionWrapper variant="alternate" size="lg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Form */}
            <FadeIn direction="left">
              <Card variant="elevated" padding="lg">
                <Heading size="h3" weight="bold" className="mb-2">Send Us a Message</Heading>
                <Paragraph color="tertiary" className="mb-6">Fill out the form and we'll get back to you within 24 hours.</Paragraph>
                <ContactForm />
              </Card>
            </FadeIn>

            {/* Map & Office Hours */}
            <FadeIn direction="right">
              <div className="space-y-6">
                <Card variant="elevated" padding="lg" className="h-full">
                  <Heading size="h3" weight="bold" className="mb-4">Our Location</Heading>
                  <div className="aspect-video rounded-xl bg-neutral-100 dark:bg-neutral-800 overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30">
                      <div className="text-center p-8">
                        <MapPinIcon className="w-16 h-16 mx-auto text-primary-500 mb-4" aria-hidden="true" />
                        <Heading size="h4" weight="bold" className="mb-2">Interactive Map</Heading>
                        <Paragraph color="tertiary" className="mb-4">Google Maps integration would go here</Paragraph>
                        <Button variant="outline" size="sm" asChild>
                          <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                            Open in Google Maps
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card variant="elevated" padding="lg">
                  <Heading size="h3" weight="bold" className="mb-4">Office Hours</Heading>
                  <div className="space-y-3">
                    {[
                      { day: 'Monday - Friday', time: '8:00 AM - 8:00 PM' },
                      { day: 'Saturday', time: '9:00 AM - 6:00 PM' },
                      { day: 'Sunday', time: 'Closed (Online support available)' },
                    ].map((schedule, i) => (
                      <div key={i} className="flex justify-between items-center py-2 border-b border-neutral-200 dark:border-neutral-800 last:border-0">
                        <span className="font-medium text-neutral-900 dark:text-neutral-50">{schedule.day}</span>
                        <span className="text-neutral-600 dark:text-neutral-400">{schedule.time}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      {/* FAQ Section */}
      <SectionWrapper size="lg">
        <Container>
          <SectionHeader
            badgeText="Frequently Asked"
            title="Quick Answers to Common Questions"
            description="Can't find what you're looking for? Contact us directly."
            centered
          />
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <FadeIn key={faq.question} direction="up" delay={index * 0.1}>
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

      {/* Social & CTA */}
      <SectionWrapper variant="gradient" size="lg">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn direction="up">
              <Heading size="display-md" weight="bold" color="inverse" className="mb-6">
                Connect With Us
              </Heading>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <Paragraph size="xl" color="inverse" className="mb-8 opacity-90">
                Follow us for updates, tips, and success stories.
              </Paragraph>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <div className="flex justify-center flex-wrap gap-4 mb-8" role="list" aria-label="Social media links">
                <SocialIcon platform="facebook" size="lg" variant="outline" href="https://facebook.com/eduprime" aria-label="Facebook" />
                <SocialIcon platform="twitter" size="lg" variant="outline" href="https://twitter.com/eduprime" aria-label="Twitter" />
                <SocialIcon platform="instagram" size="lg" variant="outline" href="https://instagram.com/eduprime" aria-label="Instagram" />
                <SocialIcon platform="youtube" size="lg" variant="outline" href="https://youtube.com/eduprime" aria-label="YouTube" />
                <SocialIcon platform="linkedin" size="lg" variant="outline" href="https://linkedin.com/company/eduprime" aria-label="LinkedIn" />
                <SocialIcon platform="whatsapp" size="lg" variant="filled" href="https://wa.me/919876543210" aria-label="WhatsApp" />
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={0.3} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="secondary" asChild className="w-full sm:w-auto">
                <Link href="/admission">Start Your Application</Link>
              </Button>
              <Button size="xl" variant="outline" asChild className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                <Link href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </Link>
              </Button>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}