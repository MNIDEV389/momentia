import type { Metadata } from 'next';
import { Accent, PlanSection } from '@/components/ui';
import { pageMeta } from '@/lib/seo';
import { IMAGES, SITE, waLink } from '@/lib/momentia-data';
import { GalleryClient } from '@/components/GalleryClient';

export const metadata: Metadata = pageMeta({
  title: 'Home Party Decoration Ideas & Photos | The Momentia Gallery',
  description:
    'Real birthday, anniversary, baby shower and family party decoration setups done at homes in Greater Noida West and Noida. Find a look and get the same on WhatsApp.',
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
