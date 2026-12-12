import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Corporate Event & Private Dinner Decoration in Noida | The Momentia',
  description:
    'Corporate dinners, office parties, launches and private dinner setups in Noida, Greater Noida West and Delhi NCR — decor, table styling and coordination.',
  path: '/events/corporate-dinners',
});

export default function CorporateDinnersPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA['corporate-dinners']} />;
}
