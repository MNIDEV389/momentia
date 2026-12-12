import type { Metadata } from 'next';
import { globalFaqJsonLd, pageMeta } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { FaqPageClient } from '@/components/FaqPageClient';
import { Accent, PlanSection } from '@/components/ui';

export const metadata: Metadata = pageMeta({
  title: 'Home Decoration FAQs — Price, Booking & Setup | The Momentia',
  description:
    'Answers on birthday and event decoration at home: price, how early to book, setup time, eggless cakes, small flats and private venues in Greater Noida West.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <div>
      <JsonLd data={globalFaqJsonLd} />
      <FaqPageClient />
      <PlanSection idPrefix="faq-plan" title={<>Still wondering? <Accent light>Just ask us.</Accent></>} />
    </div>
  );
}
