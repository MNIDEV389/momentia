import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Anniversary Decoration at Home in Greater Noida West | The Momentia',
  description:
    'Romantic anniversary decoration at home — candlelight dinners, memory walls, 25th & 50th jubilees, cake and candid photos in Greater Noida West and Noida.',
  path: '/events/anniversaries',
});

export default function AnniversariesPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA.anniversaries} />;
}
