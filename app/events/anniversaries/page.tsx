import type { Metadata } from 'next';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = {
  title: 'Anniversaries — THE MOMENTIA',
  description:
    'Candlelit anniversary dinners, silver and golden jubilee styling, memory walls, and wax-sealed tribute letters.',
};

export default function AnniversariesPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA.anniversaries} />;
}
