import { notFound } from 'next/navigation';
import IndustryPage, { industryMetadata } from '../../../components/industries/IndustryPage';
import { industries, getIndustry } from '../../../lib/industries/industries';

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }) {
  const ind = getIndustry(params.slug);
  return ind ? industryMetadata(ind) : {};
}

export default function Page({ params }) {
  const ind = getIndustry(params.slug);
  if (!ind) notFound();
  const others = industries.filter((i) => i.slug !== ind.slug).map(({ slug, name }) => ({ slug, name }));
  return <IndustryPage industry={{ ...ind, others }} />;
}
