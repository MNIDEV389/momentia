import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Anniversaries — THE MOMENTIA',
  description:
    'Candlelit anniversary dinners, silver and golden jubilee styling, memory walls, and wax-sealed tribute letters.',
  path: '/events/anniversaries',
});

export default function AnniversariesPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA.anniversaries} />;
}
