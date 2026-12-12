import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Weddings — THE MOMENTIA',
  description:
    'Intimate mandaps, Haldi, Mehendi, Sangeet, Engagement, and Reception celebrations shaped around your family.',
  path: '/events/weddings',
});

export default function WeddingsPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA.weddings} />;
}
