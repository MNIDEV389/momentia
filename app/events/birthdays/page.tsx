import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Birthday Decoration at Home in Greater Noida West & Noida | The Momentia',
  description:
    'Birthday decoration at home with balloon arches, flowers, eggless custom cake, candid photos and a surprise. First birthdays, kids themes, 50th & 60th. From ₹8,983.',
  path: '/events/birthdays',
});

export default function BirthdaysPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA.birthdays} />;
}
