import type { Metadata } from 'next';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = {
  title: 'Baby Showers — THE MOMENTIA',
  description:
    'Godh Bharai rituals, pastel high teas, floral wooden cradles, and gentle blooms styled for the mother-to-be.',
};

export default function BabyShowersPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA['baby-showers']} />;
}
