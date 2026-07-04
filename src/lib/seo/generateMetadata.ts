import { Metadata } from 'next';
import { generateAllSchemas } from './structuredData';

interface SEOConfig {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  twitterCard?: 'summary' | 'summary_large_image';
  noIndex?: boolean;
  noFollow?: boolean;
  structuredData?: object[];
  breadcrumbs?: Array<{ name: string; url: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  course?: {
    name: string;
    description: string;
    provider: string;
    price: number;
    currency: string;
    duration: string;
    category: string;
    rating?: number;
    reviewCount?: number;
  };
}

const siteConfig = {
  name: 'EduPrime',
  url: 'https://eduprime.in',
  defaultTitle: 'EduPrime - Premier Coaching Institute for JEE, NEET & Foundation',
  defaultDescription: 'India\'s leading coaching institute for JEE Main, JEE Advanced, NEET, and Foundation courses. Expert faculty, proven results, and personalized guidance.',
  ogImage: '/images/og-image.jpg',
  twitterHandle: '@eduprime',
};

export function generateMetadata(config: SEOConfig): Metadata {
  const {
    title,
    description,
    canonical,
    ogImage = siteConfig.ogImage,
    ogType = 'website',
    twitterCard = 'summary_large_image',
    noIndex = false,
    noFollow = false,
    structuredData = [],
    breadcrumbs,
    faqs,
    course,
  } = config;

  const fullTitle = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
  const fullCanonical = canonical ? `${siteConfig.url}${canonical}` : siteConfig.url;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${siteConfig.url}${ogImage}`;

  const metadata: Metadata = {
    title: fullTitle,
    description,
    robots: {
      index: !noIndex,
      follow: !noFollow,
      googleBot: {
        index: !noIndex,
        follow: !noFollow,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: ogType,
      url: fullCanonical,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: fullOgImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_IN',
    },
    twitter: {
      card: twitterCard,
      title: fullTitle,
      description,
      images: [fullOgImage],
      creator: siteConfig.twitterHandle,
    },
    alternates: {
      canonical: fullCanonical,
    },
    other: {
      'script:ld+json': JSON.stringify([
        ...generateAllSchemas('home'),
        ...structuredData,
        ...(breadcrumbs ? [generateBreadcrumbSchema(breadcrumbs)] : []),
        ...(faqs ? [generateFAQSchema(faqs)] : []),
        ...(course ? [generateCourseSchema(course)] : []),
      ]),
    },
  };

  return metadata;
}

function generateBreadcrumbSchema(breadcrumbs: Array<{ name: string; url: string }>): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url.startsWith('http') ? crumb.url : `https://eduprime.in${crumb.url}`,
    })),
  };
}

function generateFAQSchema(faqs: Array<{ question: string; answer: string }>): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function generateCourseSchema(course: {
  name: string;
  description: string;
  provider: string;
  price: number;
  currency: string;
  duration: string;
  category: string;
  rating?: number;
  reviewCount?: number;
}): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.description,
    provider: {
      '@type': 'EducationalOrganization',
      name: course.provider,
      sameAs: 'https://eduprime.in',
    },
    offers: {
      '@type': 'Offer',
      name: course.name,
      description: course.description,
      price: course.price,
      priceCurrency: course.currency,
      availability: 'https://schema.org/InStock',
      validFrom: new Date().toISOString().split('T')[0],
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: ['Online', 'Offline', 'Hybrid'],
      courseWorkload: course.duration,
      coursePrerequisites: 'Class 12 with PCM/PCB',
    },
    category: course.category,
    ...(course.rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: course.rating,
        reviewCount: course.reviewCount || 0,
        bestRating: '5',
        worstRating: '1',
      },
    }),
  };
}