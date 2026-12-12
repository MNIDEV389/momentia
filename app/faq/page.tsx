import type { Metadata } from 'next';
import { globalFaqJsonLd, pageMeta } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { FaqPageClient } from '@/components/FaqPageClient';
import { Accent, PlanSection } from '@/components/ui';

export const metadata: Metadata = pageMeta({
  title: 'FAQ — THE MOMENTIA',
  description:
    'Answers on home and private-venue styling, our 80-minute readiness guarantee, custom eggless cakes, pricing, and dedicated coordination.',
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
