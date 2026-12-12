'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, IMAGES, waLink } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

const GALLERY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'birthdays', label: 'Birthdays' },
  { id: 'anniversaries', label: 'Anniversaries' },
  { id: 'baby-showers', label: 'Baby Showers' },
  { id: 'family', label: 'Family' },
] as const;

export function GalleryClient() {
  const [activeFilter, setActiveFilter] = useState<(typeof GALLERY_FILTERS)[number]['id']>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = selectedItem !== null;

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.classList.add('overlay-open');
    // Move focus into the viewer (its close button).
    dialogRef.current?.querySelector<HTMLElement>('button')?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedItem(null);
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = [...dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      root.classList.remove('overlay-open');
      opener?.focus();
    };
  }, [isOpen]);

  const visibleItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* 1. Compact Header & Filter Tabs */}
      <section className="relative overflow-hidden bg-warm-white py-section-lg border-b border-soft-gold/35">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-20 w-[520px] h-[520px] max-w-none mix-blend-multiply opacity-35 z-0"
        >
          <SafeImage
            src={IMAGES.blossom_corner_branch}
            alt=""
            fill
            sizes="520px"
            ariaHidden
            className="object-contain"
          />
        </div>

        <div className="relative z-10 container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg items-end">
          <div className="col-span-12 lg:col-span-5 luxury-card rounded-card p-gutter-lg flex flex-col gap-gutter-sm">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-gutter-xs font-body text-label-md text-rich-plum"
            >
              <Link href="/" className="inline-flex items-center min-h-8 -my-1.5 hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium">Gallery</span>
            </nav>

            <h1 className="font-headline font-light text-display-lg text-rich-plum text-balance">
              <span className="block font-body text-label-md text-rich-plum uppercase tracking-widest mb-gutter-sm">
                Decor archive · real setups
              </span>
              Ideas you will <em className="italic font-normal text-warm-rosewood">love.</em>
            </h1>
          </div>

          <div
            className="col-span-12 lg:col-span-7 flex flex-wrap lg:flex-nowrap lg:justify-end gap-gutter-xs"
            role="tablist"
            aria-label="Filter Gallery"
          >
            {GALLERY_FILTERS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`h-12 px-gutter-md whitespace-nowrap rounded-full font-body text-label-md cursor-pointer ${
                    isSelected
                      ? 'bg-rich-plum text-warm-white'
                      : 'bg-warm-white text-rich-plum border border-soft-gold/40 hover:border-soft-gold'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Editorial Asymmetric Bento Gallery */}
      <section id="masonry" className="relative overflow-hidden bg-soft-linen py-section-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-12 w-[920px] h-[920px] max-w-none mix-blend-multiply opacity-40 -scale-x-100 -scale-y-100 z-0"
        >
          <SafeImage
            src={IMAGES.blossom_corner_branch}
            alt=""
            fill
            sizes="920px"
            ariaHidden
            className="object-contain"
          />
        </div>

        <div className="relative z-10 container-1200 px-gutter-lg">
          <div className="grid grid-cols-12 md:auto-rows-[250px] grid-flow-dense gap-gutter-lg">
            {visibleItems.map((item) => {
              const isFeatured = Boolean(item.featured) && activeFilter === 'all';
              return (
                <figure
                  key={item.id}
                  className={`group luxury-card rounded-card overflow-hidden relative ${
                    isFeatured
                      ? 'col-span-12 md:col-span-8 md:row-span-2 min-h-[320px]'
                      : 'col-span-12 md:col-span-4 md:row-span-1 min-h-[240px]'
                  }`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes={isFeatured ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                    className="photo-champagne object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`View ${item.title} setup`}
                    className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-gutter-sm right-gutter-sm w-9 h-9 rounded-full frosted-glass flex items-center justify-center text-rich-plum opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>
                  <figcaption
                    className={`pointer-events-none z-20 absolute bg-warm-white border border-soft-gold/45 shadow-md rounded-full flex items-center gap-gutter-sm ${
                      isFeatured
                        ? 'bottom-gutter-md left-gutter-md px-gutter-lg py-gutter-xs'
                        : 'bottom-gutter-sm left-gutter-sm px-gutter-md py-gutter-xs'
                    }`}
                  >
                    {isFeatured ? (
                      <>
                        <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest">
                          {item.categoryLabel}
                        </span>
                        <span className="text-soft-gold" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-headline text-body-md text-rich-plum">
                          {item.title}
                        </span>
                      </>
                    ) : (
                      <span className="font-body text-label-md text-rich-plum">{item.title}</span>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-rich-plum/85 backdrop-blur-sm flex items-center justify-center p-gutter-lg"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-warm-white rounded-card border border-soft-gold/60 max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="relative aspect-[16/10] bg-soft-linen">
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="photo-champagne object-cover"
              />
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelectedItem(null)}
                className="absolute top-gutter-md right-gutter-md w-10 h-10 rounded-full frosted-glass flex items-center justify-center text-rich-plum hover:bg-soft-linen cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div>
                <span className="font-body text-label-md uppercase tracking-widest text-warm-rosewood">
                  {selectedItem.categoryLabel}
                </span>
                <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
                  {selectedItem.title}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <a
                  href={waLink(`Hi The Momentia — I loved "${selectedItem.title}" in your gallery and would like a similar setup.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 inline-flex items-center justify-center gap-gutter-xs rounded-full bg-rich-plum text-warm-white px-gutter-lg py-gutter-xs font-body text-label-md hover:bg-[#422847]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-dusty-rose" />
                  <span>Enquire About This Look</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
