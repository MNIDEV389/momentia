import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Small Wedding, Haldi & Mehendi Decoration at Home | Greater Noida West',
  description:
    'Intimate wedding, haldi, mehendi, roka and proposal decoration at home or a private venue in Greater Noida West, Noida and Delhi NCR.',
  path: '/events/weddings',
});

export default function WeddingsPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA.weddings} />;
}
