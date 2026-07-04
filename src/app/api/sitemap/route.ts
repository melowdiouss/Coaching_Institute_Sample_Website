import { NextResponse } from 'next/server';

const siteUrl = 'https://eduprime.in';

const staticPages = [
  { url: '', changefreq: 'daily', priority: 1.0 },
  { url: '/about', changefreq: 'monthly', priority: 0.8 },
  { url: '/courses', changefreq: 'weekly', priority: 0.9 },
  { url: '/batches', changefreq: 'daily', priority: 0.9 },
  { url: '/faculty', changefreq: 'monthly', priority: 0.8 },
  { url: '/results', changefreq: 'weekly', priority: 0.8 },
  { url: '/gallery', changefreq: 'monthly', priority: 0.6 },
  { url: '/testimonials', changefreq: 'weekly', priority: 0.7 },
  { url: '/reviews', changefreq: 'daily', priority: 0.8 },
  { url: '/faqs', changefreq: 'monthly', priority: 0.7 },
  { url: '/admission', changefreq: 'weekly', priority: 0.9 },
  { url: '/contact', changefreq: 'monthly', priority: 0.8 },
  { url: '/privacy-policy', changefreq: 'yearly', priority: 0.3 },
  { url: '/terms', changefreq: 'yearly', priority: 0.3 },
];

const coursePages = [
  { url: '/courses/jee-advanced', changefreq: 'monthly', priority: 0.8 },
  { url: '/courses/jee-main', changefreq: 'monthly', priority: 0.8 },
  { url: '/courses/neet', changefreq: 'monthly', priority: 0.8 },
  { url: '/courses/foundation', changefreq: 'monthly', priority: 0.8 },
  { url: '/courses/olympiads', changefreq: 'monthly', priority: 0.7 },
  { url: '/courses/integrated', changefreq: 'monthly', priority: 0.7 },
];

const batchPages = [
  { url: '/batches/jee-advanced-regular', changefreq: 'weekly', priority: 0.8 },
  { url: '/batches/jee-advanced-weekend', changefreq: 'weekly', priority: 0.8 },
  { url: '/batches/jee-main-crash', changefreq: 'weekly', priority: 0.8 },
  { url: '/batches/neet-regular', changefreq: 'weekly', priority: 0.8 },
  { url: '/batches/neet-weekend', changefreq: 'weekly', priority: 0.8 },
  { url: '/batches/neet-crash', changefreq: 'weekly', priority: 0.8 },
  { url: '/batches/foundation-class9', changefreq: 'weekly', priority: 0.7 },
  { url: '/batches/foundation-class10', changefreq: 'weekly', priority: 0.7 },
  { url: '/batches/foundation-class11', changefreq: 'weekly', priority: 0.7 },
  { url: '/batches/olympiad-weekend', changefreq: 'weekly', priority: 0.7 },
  { url: '/batches/integrated-jee', changefreq: 'weekly', priority: 0.7 },
  { url: '/batches/integrated-neet', changefreq: 'weekly', priority: 0.7 },
];

const facultyPages = [
  { url: '/faculty/rajesh-kumar', changefreq: 'monthly', priority: 0.7 },
  { url: '/faculty/priya-sharma', changefreq: 'monthly', priority: 0.7 },
  { url: '/faculty/amit-singh', changefreq: 'monthly', priority: 0.7 },
  { url: '/faculty/sunita-rao', changefreq: 'monthly', priority: 0.7 },
  { url: '/faculty/vikram-patel', changefreq: 'monthly', priority: 0.7 },
  { url: '/faculty/anjali-mehta', changefreq: 'monthly', priority: 0.7 },
  { url: '/faculty/ramesh-iyer', changefreq: 'monthly', priority: 0.7 },
  { url: '/faculty/kavya-nair', changefreq: 'monthly', priority: 0.7 },
];

const resultPages = [
  { url: '/results/2024', changefreq: 'weekly', priority: 0.8 },
  { url: '/results/2023', changefreq: 'monthly', priority: 0.7 },
  { url: '/results/2022', changefreq: 'monthly', priority: 0.7 },
];

const testimonialPages = [
  { url: '/testimonials/aarav-sharma', changefreq: 'monthly', priority: 0.7 },
  { url: '/testimonials/priya-patel', changefreq: 'monthly', priority: 0.7 },
  { url: '/testimonials/rohan-gupta', changefreq: 'monthly', priority: 0.7 },
  { url: '/testimonials/ananya-singh', changefreq: 'monthly', priority: 0.7 },
  { url: '/testimonials/arjun-mehta', changefreq: 'monthly', priority: 0.7 },
  { url: '/testimonials/sneha-reddy', changefreq: 'monthly', priority: 0.7 },
];

const allPages = [
  ...staticPages,
  ...coursePages,
  ...batchPages,
  ...facultyPages,
  ...resultPages,
  ...testimonialPages,
];

export async function GET() {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${allPages.map(page => `  <url>
    <loc>https://eduprime.in${page.url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}