import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Family Function, Housewarming & Festive Decoration | Greater Noida West',
  description:
    'Decoration for family get-togethers, housewarming (griha pravesh), Diwali and festive parties at home in Greater Noida West and Noida. One team, ready early.',
  path: '/events/family-celebrations',
});

export default function FamilyCelebrationsPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA['family-celebrations']} />;
}
