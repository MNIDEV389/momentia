'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, Phone } from 'lucide-react';
import { IMAGES, SITE } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';

const EVENT_MENU_HIGHLIGHTS = [
  { label: 'Birthdays', href: '/events/birthdays' },
  { label: 'Anniversaries', href: '/events/anniversaries' },
  { label: 'Baby Showers', href: '/events/baby-showers' },
  { label: 'Family Celebrations', href: '/events/family-celebrations' },
];

const EVENT_MENU_MORE = [
  { label: 'Weddings', href: '/events/weddings' },
  { label: 'Corporate and Dinners', href: '/events/corporate-dinners' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [dropdownPath, setDropdownPath] = useState<string | null>(null);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dropdownOpen = dropdownPath === pathname;
  const mobileOpen = mobilePath === pathname;

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownPath(null);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setDropdownPath(null);
        setMobilePath(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('overlay-open', mobileOpen);
    return () => document.documentElement.classList.remove('overlay-open');
  }, [mobileOpen]);

  const isEventsActive = pathname.startsWith('/events');

  return (
    <header className="fixed top-0 inset-x-0 z-50 nav-frosted">
      <div className="container-1200 px-gutter-md sm:px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm sm:gap-gutter-lg">
        {/* Zone 1: Brand Emblem & Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-gutter-sm min-h-11 px-gutter-xs rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rich-plum shrink-0 whitespace-nowrap"
        >
          <span
            className="relative block w-8 h-8 rounded-full bg-warm-white overflow-hidden border border-soft-gold/70 shrink-0"
            aria-hidden="true"
          >
            <SafeImage
              src={IMAGES.momentia_emblem}
              alt=""
              fill
              sizes="32px"
              ariaHidden
              className="object-cover scale-125"
            />
          </span>
          <span className="font-headline font-semibold text-[1.25rem] sm:text-headline-md text-rich-plum tracking-wide leading-none whitespace-nowrap">
            {SITE.name}
          </span>
        </Link>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg xl:gap-gutter-xl">
          <Link
            href="/"
            className={`min-h-11 inline-flex items-center font-body text-label-lg whitespace-nowrap shrink-0 hover:text-warm-rosewood ${
              pathname === '/'
                ? 'text-rich-plum underline underline-offset-4'
                : 'text-rich-plum'
            }`}
          >
            Home
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownPath(pathname)}
            onMouseLeave={() => setDropdownPath(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setDropdownPath(null);
            }}
          >
            <div className="inline-flex items-center gap-1">
              <Link
                href="/events"
                className={`min-h-11 inline-flex items-center font-body text-label-lg whitespace-nowrap shrink-0 hover:text-warm-rosewood ${
                  isEventsActive
                    ? 'text-rich-plum underline underline-offset-4'
                    : 'text-rich-plum'
                }`}
              >
                Events
              </Link>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                aria-label="Toggle Events menu"
                onClick={() => setDropdownPath((prev) => (prev === pathname ? null : pathname))}
                className="min-h-11 inline-flex items-center font-body text-label-lg text-rich-plum hover:text-warm-rosewood rounded-full px-1 shrink-0"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-1 w-60 z-50">
                <div className="frosted-glass rounded-card p-gutter-sm flex flex-col gap-gutter-xs">
                  <Link
                    href="/events"
                    className="min-h-11 flex items-center px-gutter-md rounded-sm font-body text-body-md font-semibold text-rich-plum hover:bg-soft-linen"
                  >
                    All Events
                  </Link>
                  <span className="px-gutter-md pt-gutter-xs font-body text-label-md text-rich-plum/80 uppercase tracking-widest">
                    Highlights
                  </span>
                  {EVENT_MENU_HIGHLIGHTS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`min-h-11 flex items-center px-gutter-md rounded-sm font-body text-body-md hover:bg-soft-linen ${
                        pathname === item.href
                          ? 'bg-soft-linen font-semibold text-warm-rosewood'
                          : 'text-rich-plum'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="border-t border-soft-gold/40 my-gutter-xs" />
                  <span className="px-gutter-md pt-gutter-xs font-body text-label-md text-rich-plum/80 uppercase tracking-widest">
                    More
                  </span>
                  {EVENT_MENU_MORE.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`min-h-11 flex items-center px-gutter-md rounded-sm font-body text-body-md hover:bg-soft-linen ${
                        pathname === item.href
                          ? 'bg-soft-linen font-semibold text-warm-rosewood'
                          : 'text-rich-plum'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/gallery"
            className={`min-h-11 inline-flex items-center font-body text-label-lg whitespace-nowrap shrink-0 hover:text-warm-rosewood ${
              pathname === '/gallery'
                ? 'text-rich-plum underline underline-offset-4'
                : 'text-rich-plum'
            }`}
          >
            Gallery
          </Link>

          <Link
            href="/why-choose-us"
            className={`min-h-11 inline-flex items-center font-body text-label-lg whitespace-nowrap shrink-0 hover:text-warm-rosewood ${
              pathname === '/why-choose-us'
                ? 'text-rich-plum underline underline-offset-4'
                : 'text-rich-plum'
            }`}
          >
            Why Choose Us
          </Link>

          <Link
            href="/about-us"
            className={`min-h-11 inline-flex items-center font-body text-label-lg whitespace-nowrap shrink-0 hover:text-warm-rosewood ${
              pathname === '/about-us'
                ? 'text-rich-plum underline underline-offset-4'
                : 'text-rich-plum'
            }`}
          >
            About Us
          </Link>

          <Link
            href="/faq"
            className={`min-h-11 inline-flex items-center font-body text-label-lg whitespace-nowrap shrink-0 hover:text-warm-rosewood ${
              pathname === '/faq'
                ? 'text-rich-plum underline underline-offset-4'
                : 'text-rich-plum'
            }`}
          >
            FAQ
          </Link>
        </nav>

        {/* Zone 3: Contact Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            href="/contact"
            className="hidden sm:inline-flex min-h-11 items-center justify-center gap-gutter-sm bg-rich-plum text-warm-white px-gutter-lg py-gutter-sm rounded-full font-body text-label-lg hover:bg-[#422847] whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-dusty-rose shrink-0" aria-hidden="true" />
            <span>Contact</span>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobilePath((prev) => (prev === pathname ? null : pathname))}
            className="lg:hidden min-h-11 min-w-11 inline-flex items-center justify-center rounded-full border border-soft-gold/60 bg-warm-white text-rich-plum hover:bg-soft-linen"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-soft-gold/35 bg-warm-white/95 backdrop-blur-lg px-gutter-lg py-gutter-md flex flex-col gap-gutter-xs max-h-[80vh] overflow-y-auto"
        >
          <Link
            href="/"
            className="min-h-11 flex items-center px-gutter-md rounded-sm font-body text-label-lg text-rich-plum hover:bg-soft-linen"
          >
            Home
          </Link>
          <Link
            href="/events"
            className="min-h-11 flex items-center px-gutter-md rounded-sm font-body text-label-lg text-rich-plum hover:bg-soft-linen"
          >
            All Events
          </Link>
          <div className="pl-gutter-md flex flex-col gap-gutter-xs border-t border-soft-gold/25 pt-gutter-xs">
            {[...EVENT_MENU_HIGHLIGHTS, ...EVENT_MENU_MORE].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-11 flex items-center px-gutter-md rounded-sm font-body text-body-md text-rich-plum/90 hover:bg-soft-linen"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="border-t border-soft-gold/25 pt-gutter-xs flex flex-col gap-gutter-xs">
            <Link
              href="/gallery"
              className="min-h-11 flex items-center px-gutter-md rounded-sm font-body text-label-lg text-rich-plum hover:bg-soft-linen"
            >
              Gallery
            </Link>
            <Link
              href="/why-choose-us"
              className="min-h-11 flex items-center px-gutter-md rounded-sm font-body text-label-lg text-rich-plum hover:bg-soft-linen"
            >
              Why Choose Us
            </Link>
            <Link
              href="/about-us"
              className="min-h-11 flex items-center px-gutter-md rounded-sm font-body text-label-lg text-rich-plum hover:bg-soft-linen"
            >
              About Us
            </Link>
            <Link
              href="/faq"
              className="min-h-11 flex items-center px-gutter-md rounded-sm font-body text-label-lg text-rich-plum hover:bg-soft-linen"
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              className="min-h-11 flex items-center px-gutter-md rounded-sm font-body text-label-lg text-rich-plum hover:bg-soft-linen"
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
