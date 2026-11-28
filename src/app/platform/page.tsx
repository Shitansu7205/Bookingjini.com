import type { Metadata } from 'next';

import { SectionDivider } from '@/components/layout/SectionDivider';
import { PlatformHero } from './PlatformHero';
import { PillarExplorer } from './PillarExplorer';
import { PILLARS, parsePillar } from './pillars';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

// Reading searchParams keeps the page dynamic, so the selected pillar is server-rendered (no flash)
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const id = parsePillar((await searchParams).pillar);
  const pillar = PILLARS.find((p) => p.id === id)!;
  return {
    title: `${pillar.name} | Platform | Booking Jini`,
    description:
      'Sell direct, distribute, manage and retain from one login. Booking engine, channel manager, PMS and guest CRM in one hotel platform.',
  };
}

// One page, four pillars: ?pillar=sell-direct | distribute | manage | retain picks which one is shown
export default async function PlatformPage({ searchParams }: Props) {
  await searchParams;
  return (
    <main className='w-full'>
      <PlatformHero />
      <SectionDivider />
      <PillarExplorer />
    </main>
  );
}
