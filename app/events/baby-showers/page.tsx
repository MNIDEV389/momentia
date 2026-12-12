import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Baby Shower & Godh Bharai Decoration in Greater Noida West | The Momentia',
  description:
    'Baby shower and Godh Bharai decoration at home — floral seating, pastel decor, cake and photos, set up before guests arrive. Greater Noida West, Noida, Delhi NCR.',
  path: '/events/baby-showers',
});

export default function BabyShowersPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA['baby-showers']} />;
}
