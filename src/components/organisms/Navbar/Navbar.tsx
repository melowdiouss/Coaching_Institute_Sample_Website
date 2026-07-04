'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/atoms/Button';
import { NavbarItem } from '@/components/molecules/NavbarItem';
import { SocialIcon } from '@/components/molecules/SocialIcon';
import { ThemeToggle } from '@/components/molecules/ThemeToggle';
import {
  GraduationCap,
  Menu,
  X,
} from 'lucide-react';

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Courses',
    href: '/courses',
    dropdown: {
      items: [
        { label: 'All Courses', href: '/courses', description: 'Browse all available courses' },
        { label: 'JEE Preparation', href: '/courses?category=jee', description: 'IIT JEE Main & Advanced' },
        { label: 'NEET Preparation', href: '/courses?category=neet', description: 'Medical entrance preparation' },
        { label: 'Foundation', href: '/courses?category=foundation', description: 'Class 8-10 foundation courses' },
        { label: 'Olympiads', href: '/courses?category=olympiads', description: 'NTSE, KVPY, Olympiads' },
      ],
      trigger: 'hover' as const,
    },
  },
  {
    label: 'Batches',
    href: '/batches',
    dropdown: {
      items: [
        { label: 'Upcoming Batches', href: '/batches?status=upcoming', description: 'Batches starting soon' },
        { label: 'Ongoing Batches', href: '/batches?status=ongoing', description: 'Currently running batches' },
        { label: 'Online Batches', href: '/batches?mode=online', description: 'Live online classes' },
        { label: 'Offline Batches', href: '/batches?mode=offline', description: 'Classroom programs' },
      ],
      trigger: 'hover' as const,
    },
  },
  { label: 'Faculty', href: '/faculty' },
  { label: 'Results', href: '/results' },
  {
    label: 'More',
    href: '#',
    dropdown: {
      items: [
        { label: 'Testimonials', href: '/testimonials', description: 'Student success stories' },
        { label: 'Gallery', href: '/gallery', description: 'Campus & events gallery' },
        { label: 'FAQs', href: '/faqs', description: 'Frequently asked questions' },
        { label: 'Admission', href: '/admission', description: 'Admission process & forms' },
      ],
      trigger: 'hover' as const,
    },
  },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/98 dark:bg-neutral-950/98 backdrop-blur-lg shadow-elevation-2 border-b border-neutral-200 dark:border-neutral-800'
          : 'bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-transparent'
      )}
      role="banner"
    >
      <nav className="container mx-auto px-6" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-primary-600 dark:text-primary-400 hover:opacity-80 transition-opacity"
            aria-label="Coaching Institute Home"
          >
            <GraduationCap className="w-8 h-8 text-primary-600 dark:text-primary-400" aria-hidden="true" />
            <span className="hidden sm:block">EduPrime</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-1">
            <ul className="flex items-center gap-1" role="menubar">
              {navigation.map((item, index) => (
                <NavbarItem
                  key={index}
                  label={item.label}
                  href={item.href}
                  dropdown={item.dropdown}
                />
              ))}
            </ul>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <ThemeToggle />
            <SocialIcon platform="whatsapp" size="md" variant="filled" href="https://wa.me/919876543210" aria-label="Chat on WhatsApp" />
            <Button variant="primary" size="sm" asChild>
              <Link href="/admission">Get Admission</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div id="mobile-menu" className="lg:hidden animate-slide-down border-t border-neutral-200 dark:border-neutral-800 py-4">
            <ul className="flex flex-col gap-1" role="menubar">
              {navigation.map((item, index) => (
                <NavbarItem
                  key={index}
                  label={item.label}
                  href={item.href}
                  dropdown={item.dropdown}
                />
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex gap-3 justify-center">
                <SocialIcon platform="facebook" size="md" variant="outline" href="https://facebook.com" aria-label="Facebook" />
                <SocialIcon platform="twitter" size="md" variant="outline" href="https://twitter.com" aria-label="Twitter" />
                <SocialIcon platform="instagram" size="md" variant="outline" href="https://instagram.com" aria-label="Instagram" />
                <SocialIcon platform="youtube" size="md" variant="outline" href="https://youtube.com" aria-label="YouTube" />
                <SocialIcon platform="linkedin" size="md" variant="outline" href="https://linkedin.com" aria-label="LinkedIn" />
              </div>
              <div className="flex justify-center mt-2 mb-2">
                <ThemeToggle />
              </div>
              <Button variant="primary" fullWidth asChild>
                <Link href="/admission">Get Admission</Link>
              </Button>
              <Button variant="outline" fullWidth asChild>
                <Link href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}