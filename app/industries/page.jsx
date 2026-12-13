import Link from 'next/link';
import Footer from '../../components/shared/Footer';
import GuideCta from '../../components/guides/GuideCta';
import JsonLd from '../../components/guides/JsonLd';
import { industries } from '../../lib/industries/industries';
import { SITE_URL } from '../../lib/site';

const title = 'Industries We Serve: Safety & Compliance Consultants Kenya | Mvono Consultants';
const description =
  'Safety, fire, plant inspection, energy and environmental compliance services for Kenyan factories, hotels, hospitals and schools.';

export const metadata = {
  title,
  description,
  keywords: [
    'industries served Mvono Consultants',
    'safety consultants Kenya industries',
    'factory safety audit Kenya',
    'hotel fire safety audit Kenya',
    'hospital fire safety audit Kenya',
    'school fire safety audit Kenya',
  ],
  alternates: { canonical: `${SITE_URL}/industries` },
  openGraph: { title, description, url: `${SITE_URL}/industries`, siteName: 'Mvono Consultants', type: 'website', locale: 'en_KE' },
  twitter: { card: 'summary', title, description },
};

export default function IndustriesHubPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Industries We Serve',
      description,
      url: `${SITE_URL}/industries`,
      inLanguage: 'en-KE',
      publisher: { '@type': 'Organization', name: 'Mvono Consultants', url: SITE_URL },
      hasPart: industries.map((i) => ({ '@type': 'WebPage', name: i.title, url: `${SITE_URL}/industries/${i.slug}` })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Industries', item: `${SITE_URL}/industries` },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <main className="overflow-x-hidden bg-white">
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white pt-28 pb-16">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Industries We Serve</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Every sector carries its own risks and its own compliance obligations. See what the law asks of your workplace
              and how we help you meet it.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-5xl !py-14">
          <div className="grid gap-6 md:grid-cols-2 mb-16">
            {industries.map((i) => (
              <Link
                key={i.slug}
                href={`/industries/${i.slug}`}
                className="group block rounded-lg border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-blue-300 transition"
              >
                <h2 className="text-2xl font-bold text-blue-900 mb-2">{i.name}</h2>
                <p className="text-slate-600 mb-4">{i.summary}</p>
                <span className="font-semibold text-blue-700 group-hover:underline">See what we do →</span>
              </Link>
            ))}
          </div>

          <p className="text-lg text-slate-600 mb-16">
            We also work with construction, oil and gas, food processing, warehousing and other sectors. Whatever your industry,
            our <Link href="/guides" className="text-blue-700 hover:underline">compliance guides</Link> explain the rules that
            apply, and our <Link href="/templates" className="text-blue-700 hover:underline">free templates</Link> help with
            the paperwork.
          </p>

          <GuideCta />
        </div>
        <Footer />
      </main>
    </>
  );
}
