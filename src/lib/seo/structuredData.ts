import { Metadata } from 'next';

export interface StructuredDataConfig {
  type: 'Organization' | 'LocalBusiness' | 'Course' | 'FAQPage' | 'BreadcrumbList' | 'Review' | 'AggregateRating';
  data: Record<string, unknown>;
}

export function generateOrganizationSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'EduPrime',
    alternateName: 'EduPrime Coaching Institute',
    url: 'https://eduprime.in',
    logo: 'https://eduprime.in/images/logo.png',
    description: 'India\'s premier coaching institute for JEE, NEET, and Foundation courses with 15+ years of excellence.',
    foundingDate: '2010',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Education Street',
      addressLocality: 'Knowledge City',
      addressRegion: 'KC',
      postalCode: '12345',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-98765-43210',
      contactType: 'customer service',
      availableLanguage: ['English', 'Hindi'],
      hoursAvailable: 'Mo-Sa 08:00-20:00',
    },
    sameAs: [
      'https://facebook.com/eduprime',
      'https://twitter.com/eduprime',
      'https://instagram.com/eduprime',
      'https://youtube.com/eduprime',
      'https://linkedin.com/company/eduprime',
    ],
    knowsAbout: [
      'JEE Advanced Coaching',
      'JEE Main Coaching',
      'NEET Medical Coaching',
      'Foundation Courses',
      'Olympiad Preparation',
    ],
    offers: {
      '@type': 'Offer',
      name: 'JEE Advanced Program',
      description: 'Comprehensive 2-year program for IIT JEE Advanced',
      price: '180000',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
    },
  };
}

export function generateLocalBusinessSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'EduPrime Coaching Institute',
    image: 'https://eduprime.in/images/campus-main.jpg',
    '@id': 'https://eduprime.in',
    url: 'https://eduprime.in',
    telephone: '+91-98765-43210',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Education Street',
      addressLocality: 'Knowledge City',
      addressRegion: 'KC',
      postalCode: '12345',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '28.6139',
      longitude: '77.2090',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '20:00',
      },
    ],
    priceRange: '₹60,000 - ₹2,20,000',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, Debit Card, UPI, EMI',
    areaServed: 'IN',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '5000',
      bestRating: '5',
      worstRating: '1',
    },
    review: [
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Aarav Sharma',
        },
        datePublished: '2024-06-15',
        reviewBody: 'Best decision of my life. The faculty is exceptional, especially Prof. Rajesh Kumar for Physics.',
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '5',
          bestRating: '5',
          worstRating: '1',
        },
      },
    ],
  };
}

export function generateCourseSchema(course: {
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

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>): object {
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

export function generateBreadcrumbSchema(breadcrumbs: Array<{ name: string; url: string }>): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

export function generateReviewSchema(review: {
  author: string;
  datePublished: string;
  reviewBody: string;
  reviewRating: number;
  itemReviewed: {
    name: string;
    type: 'Course' | 'Organization';
  };
}): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: review.author,
    },
    datePublished: review.datePublished,
    reviewBody: review.reviewBody,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.reviewRating,
      bestRating: '5',
      worstRating: '1',
    },
    itemReviewed: {
      '@type': review.itemReviewed.type,
      name: review.itemReviewed.name,
    },
  };
}

export function generateAggregateRatingSchema(ratingValue: number, reviewCount: number): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'AggregateRating',
    ratingValue: ratingValue,
    reviewCount: reviewCount,
    bestRating: '5',
    worstRating: '1',
  };
}

export function generateSitemapSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'EduPrime',
    url: 'https://eduprime.in',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://eduprime.in/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function generateAllSchemas(pageType: string, data?: Record<string, unknown>): object[] {
  const schemas = [generateOrganizationSchema(), generateSitemapSchema()];
  
  switch (pageType) {
    case 'home':
      schemas.push(generateLocalBusinessSchema());
      break;
    case 'course':
      if (data) {
        schemas.push(generateCourseSchema(data as any));
      }
      break;
    case 'faq':
      if (data?.faqs) {
        schemas.push(generateFAQSchema(data.faqs as any));
      }
      break;
    case 'breadcrumb':
      if (data?.breadcrumbs) {
        schemas.push(generateBreadcrumbSchema(data.breadcrumbs as any));
      }
      break;
    case 'review':
      if (data) {
        schemas.push(generateReviewSchema(data as any));
      }
      break;
    case 'aggregateRating':
      if (data?.ratingValue && data?.reviewCount) {
        schemas.push(generateAggregateRatingSchema(data.ratingValue as number, data.reviewCount as number));
      }
      break;
  }
  
  return schemas;
}