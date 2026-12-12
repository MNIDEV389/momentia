import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { OCCASIONS_DATA } from '@/lib/momentia-data';
import { OccasionPageTemplate } from '@/components/OccasionPageTemplate';

export const metadata: Metadata = pageMeta({
  title: 'Birthdays — THE MOMENTIA',
  description:
    'Bespoke birthday decor, artisanal buttercream cakes, candid portraits, and surprise keepsakes styled at home or private venue.',
  path: '/events/birthdays',
});

export default function BirthdaysPage() {
  return <OccasionPageTemplate config={OCCASIONS_DATA.birthdays} />;
}
