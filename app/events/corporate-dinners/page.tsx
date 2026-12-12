import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Corporate & Dinners — THE MOMENTIA',
  description:
    'Private dinner parties, executive hosting, launches, awards nights, and terrace team offsites styled cleanly.',
  path: '/events/corporate-dinners',
});

export default function CorporateDinnersPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA['corporate-dinners']} />;
}
