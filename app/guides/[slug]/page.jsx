import { notFound } from 'next/navigation';
import GuidePage, { guideMetadata } from '../../../components/guides/GuidePage';
import { guidesIn } from '../../../lib/guides';

const SECTION = 'guides';

export const dynamicParams = false;

export function generateStaticParams() {
  return guidesIn(SECTION).map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }) {
  const guide = guidesIn(SECTION).find((g) => g.slug === params.slug);
  return guide ? guideMetadata(guide) : {};
}

export default function Page({ params }) {
  const guide = guidesIn(SECTION).find((g) => g.slug === params.slug);
  if (!guide) notFound();
  return <GuidePage guide={guide} />;
}
