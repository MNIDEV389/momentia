import type { Metadata } from 'next';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = {
  title: 'Weddings — THE MOMENTIA',
  description:
    'Intimate mandaps, Haldi, Mehendi, Sangeet, Engagement, and Reception celebrations shaped around your family.',
};

export default function WeddingsPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA.weddings} />;
}
