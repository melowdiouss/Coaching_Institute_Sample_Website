import { NextResponse } from 'next/server';

export async function GET() {
  const robotsTxt = `User-agent: *
Allow: /

# Disallow admin and private areas
Disallow: /api/
Disallow: /admin/
Disallow: /dashboard/
Disallow: /auth/
Disallow: /_next/
Disallow: /static/
Disallow: /*.json$
Disallow: /*.xml$

# Sitemap
Sitemap: https://eduprime.in/api/sitemap

# Host
Host: https://eduprime.in

# Crawl-delay
Crawl-delay: 10`;

  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}