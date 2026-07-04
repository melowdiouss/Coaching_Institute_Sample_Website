'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { FooterLink } from '@/components/molecules/FooterLink';
import { SocialIcon } from '@/components/molecules/SocialIcon';
import { Button } from '@/components/atoms/Button';
import {
  MapPin,
  Mail,
  Phone,
  MessageSquare,
  GraduationCap,
} from 'lucide-react';

const footerData = {
  company: {
    name: 'EduPrime',
    description: 'Empowering students with quality education since 2010. Your success is our mission.',
    address: '123 Education Street, Knowledge City, KC 12345',
    phone: '+91 98765 43210',
    email: 'info@eduprime.com',
    hours: 'Mon - Sat: 8:00 AM - 8:00 PM',
  },
  quickLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Courses', href: '/courses' },
    { label: 'Batches', href: '/batches' },
    { label: 'Faculty', href: '/faculty' },
    { label: 'Results', href: '/results' },
    { label: 'Testimonials', href: '/testimonials' },
  ],
  resources: [
    { label: 'Admission Process', href: '/admission' },
    { label: 'Fee Structure', href: '/admission#fees' },
    { label: 'Scholarships', href: '/admission#scholarships' },
    { label: 'FAQs', href: '/faqs' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Blog', href: '/blog' },
  ],
  support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Refund Policy', href: '/refund-policy' },
    { label: 'Sitemap', href: '/sitemap' },
  ],
  socialLinks: [
    { platform: 'facebook' as const, href: 'https://facebook.com/eduprime' },
    { platform: 'twitter' as const, href: 'https://twitter.com/eduprime' },
    { platform: 'instagram' as const, href: 'https://instagram.com/eduprime' },
    { platform: 'youtube' as const, href: 'https://youtube.com/eduprime' },
    { platform: 'linkedin' as const, href: 'https://linkedin.com/company/eduprime' },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800" role="contentinfo">
      <div className="container mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary-600 dark:text-primary-400 mb-4" aria-label="EduPrime Home">
              <GraduationCap className="w-8 h-8 text-primary-600 dark:text-primary-400" aria-hidden="true" />
              <span>{footerData.company.name}</span>
            </Link>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6 max-w-xs">{footerData.company.description}</p>
            <div className="space-y-3 text-sm text-neutral-600 dark:text-neutral-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-primary-500" aria-hidden="true" />
                <span>{footerData.company.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 flex-shrink-0 text-primary-500" aria-hidden="true" />
                <a href={`mailto:${footerData.company.email}`} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">{footerData.company.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 flex-shrink-0 text-primary-500" aria-hidden="true" />
                <a href={`tel:${footerData.company.phone}`} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">{footerData.company.phone}</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <nav className="space-y-3" aria-label="Quick links">
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-50">Quick Links</h3>
            <ul className="space-y-2">
              {footerData.quickLinks.map((link, index) => (
                <li key={index}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav className="space-y-3" aria-label="Resources">
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-50">Resources</h3>
            <ul className="space-y-2">
              {footerData.resources.map((link, index) => (
                <li key={index}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav className="space-y-3" aria-label="Support">
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-50">Support</h3>
            <ul className="space-y-2">
              {footerData.support.map((link, index) => (
                <li key={index}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-50">Stay Connected</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Follow us for updates and educational content</p>
            <div className="flex flex-wrap gap-3" role="list" aria-label="Social media links">
              {footerData.socialLinks.map((social, index) => (
                <SocialIcon
                  key={index}
                  platform={social.platform}
                  href={social.href}
                  size="md"
                  variant="outline"
                  aria-label={social.platform.charAt(0).toUpperCase() + social.platform.slice(1)}
                />
              ))}
            </div>
            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <Button variant="outline" fullWidth asChild>
                <Link href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="w-5 h-5 mr-2" aria-hidden="true" />
                  Chat on WhatsApp
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}