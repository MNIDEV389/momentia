import type { Metadata } from 'next';
import { Accent, PlanSection } from '@/components/ui';
import { pageMeta } from '@/lib/seo';
import { IMAGES, SITE, waLink } from '@/lib/momentia-data';
import { GalleryClient } from '@/components/GalleryClient';

export const metadata: Metadata = pageMeta({
  title: 'Gallery — THE MOMENTIA',
  description:
    'Explore real home and private-venue celebrations styled by The Momentia across birthdays, anniversaries, baby showers, and family gatherings.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <div>
      <GalleryClient />

      <PlanSection idPrefix="gallery-plan" title={<>Saw a look you love? <Accent light>Let's make it yours.</Accent></>} />
    </div>
  );
}
