import type { Metadata } from 'next';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = {
  title: 'Family Celebrations — THE MOMENTIA',
  description:
    'Reunion lunches, housewarmings, retirements, graduations, and festive hosting styled with quiet warmth.',
};

export default function FamilyCelebrationsPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA['family-celebrations']} />;
}
