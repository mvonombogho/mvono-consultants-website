import Link from 'next/link';
import Footer from '../../components/shared/Footer';
import GuideCta from '../../components/guides/GuideCta';
import JsonLd from '../../components/guides/JsonLd';
import { allGuides, CATEGORIES } from '../../lib/guides';
import { templates } from '../../lib/templates/templates';
import { SITE_URL } from '../../lib/site';

const title = 'Safety, Energy & Environmental Compliance Guides Kenya | Mvono Consultants';
const description =
  'Free plain-language guides to Kenyan workplace safety, energy and environmental law, international standards like ISO 45001, and downloadable templates.';

export const metadata = {
  title,
  description,
  keywords: [
    'compliance guides Kenya',
    'workplace safety law Kenya',
    'energy audit regulations Kenya',
    'NEMA EIA requirements',
    'ISO 45001 Kenya',
    'safety templates Kenya',
  ],
  alternates: { canonical: `${SITE_URL}/guides` },
  openGraph: { title, description, url: `${SITE_URL}/guides`, siteName: 'Mvono Consultants', type: 'website', locale: 'en_KE' },
  twitter: { card: 'summary', title, description },
};

export default function GuidesHubPage() {
  const groups = CATEGORIES.map((c) => ({ ...c, items: allGuides.filter((g) => g.category === c.key) })).filter(
    (c) => c.items.length > 0
  );

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Compliance Guides',
      description,
      url: `${SITE_URL}/guides`,
      inLanguage: 'en-KE',
      publisher: { '@type': 'Organization', name: 'Mvono Consultants', url: SITE_URL },
      hasPart: allGuides.map((g) => ({ '@type': 'Article', headline: g.title, url: `${SITE_URL}${g.href}` })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Compliance Guides', item: `${SITE_URL}/guides` },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <main className="overflow-x-hidden bg-white">
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white pt-28 pb-16">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Compliance Guides</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Kenyan safety, energy and environmental law, and the international standards behind good practice, explained
              in plain language.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-5xl !py-14">
          <nav aria-label="Categories" className="mb-14 flex flex-wrap gap-3">
            {groups.map((g) => (
              <a key={g.key} href={`#${g.key}`} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-800">
                {g.name}
              </a>
            ))}
            <a href="#templates" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-800">
              Free templates
            </a>
          </nav>

          {groups.map((g) => (
            <section key={g.key} id={g.key} className="mb-16 scroll-mt-28" aria-labelledby={`${g.key}-heading`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h2 id={`${g.key}-heading`} className="text-3xl font-bold text-blue-900">{g.name}</h2>
                {g.href && (
                  <Link href={g.href} className="font-semibold text-blue-700 hover:underline">
                    {g.linkText || 'See all'} →
                  </Link>
                )}
              </div>
              <p className="text-lg text-slate-600 mb-6">{g.blurb}</p>
              <div className="grid gap-5 md:grid-cols-2">
                {g.items.map((r) => (
                  <Link key={r.slug} href={r.href} className="block rounded-lg border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-300 transition">
                    <p className="text-sm font-medium text-blue-700 mb-1">{r.citation}</p>
                    <h3 className="text-lg font-semibold text-slate-900">{r.shortTitle}</h3>
                  </Link>
                ))}
              </div>
            </section>
          ))}

          <section id="templates" className="mb-16 scroll-mt-28" aria-labelledby="templates-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <h2 id="templates-heading" className="text-3xl font-bold text-blue-900">Free templates</h2>
              <Link href="/templates" className="font-semibold text-blue-700 hover:underline">All templates →</Link>
            </div>
            <p className="text-lg text-slate-600 mb-6">Editable Word and printable PDF templates for everyday safety paperwork.</p>
            <div className="grid gap-5 md:grid-cols-2">
              {templates.map((t) => (
                <Link key={t.slug} href={`/templates/${t.slug}`} className="block rounded-lg border border-slate-200 bg-slate-50 p-5 hover:shadow-lg hover:border-blue-300 transition">
                  <h3 className="text-lg font-semibold text-slate-900">{t.name}</h3>
                  <p className="text-slate-600 mt-1">{t.summary}</p>
                </Link>
              ))}
            </div>
          </section>

          <GuideCta />
        </div>
        <Footer />
      </main>
    </>
  );
}
