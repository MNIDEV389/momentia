import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Family Celebrations — THE MOMENTIA',
  description:
    'Reunion lunches, housewarmings, retirements, graduations, and festive hosting styled with quiet warmth.',
  path: '/events/family-celebrations',
});

export default function FamilyCelebrationsPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA['family-celebrations']} />;
}
