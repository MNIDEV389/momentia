import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Baby Showers — THE MOMENTIA',
  description:
    'Godh Bharai rituals, pastel high teas, floral wooden cradles, and gentle blooms styled for the mother-to-be.',
  path: '/events/baby-showers',
});

export default function BabyShowersPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA['baby-showers']} />;
}
