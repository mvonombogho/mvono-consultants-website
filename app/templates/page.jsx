import Link from 'next/link';
import Footer from '../../components/shared/Footer';
import GuideCta from '../../components/guides/GuideCta';
import JsonLd from '../../components/guides/JsonLd';
import { templates } from '../../lib/templates/templates';
import { SITE_URL } from '../../lib/site';

const title = 'Free Health & Safety Templates Kenya (Word & PDF) | Mvono Consultants';
const description =
  'Free safety templates for Kenyan workplaces: risk assessment, safety policy, JSA, incident report, toolbox talks and committee minutes. Editable Word and PDF.';

export const metadata = {
  title,
  description,
  keywords: [
    'health and safety templates Kenya',
    'free safety forms',
    'risk assessment template',
    'safety policy template Kenya',
    'incident report form',
    'toolbox talk record',
  ],
  alternates: { canonical: `${SITE_URL}/templates` },
  openGraph: { title, description, url: `${SITE_URL}/templates`, siteName: 'Mvono Consultants', type: 'website', locale: 'en_KE' },
  twitter: { card: 'summary', title, description },
};

export default function TemplatesHubPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Free Health and Safety Templates',
      description,
      url: `${SITE_URL}/templates`,
      inLanguage: 'en-KE',
      publisher: { '@type': 'Organization', name: 'Mvono Consultants', url: SITE_URL },
      hasPart: templates.map((t) => ({ '@type': 'DigitalDocument', name: t.name, url: `${SITE_URL}/templates/${t.slug}` })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Free Templates', item: `${SITE_URL}/templates` },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <main className="overflow-x-hidden bg-white">
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white pt-28 pb-16">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Free Health and Safety Templates</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Everyday safety paperwork for Kenyan workplaces, ready to use: editable in Word, or print the PDF.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-5xl !py-14">
          <div className="grid gap-6 md:grid-cols-2 mb-16">
            {templates.map((t) => (
              <div key={t.slug} className="flex flex-col rounded-lg border border-slate-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-slate-900 mb-2">
                  <Link href={`/templates/${t.slug}`} className="hover:text-blue-800">{t.name}</Link>
                </h2>
                <p className="text-slate-600 mb-5 flex-1">{t.summary}</p>
                <div className="flex flex-wrap gap-3 text-sm font-semibold">
                  <Link href={`/templates/${t.slug}`} className="text-blue-700 hover:underline">How to use it →</Link>
                  <a href={`/downloads/templates/${t.slug}.docx`} download className="text-slate-700 hover:text-blue-800">Word ↓</a>
                  <a href={`/downloads/templates/${t.slug}.pdf`} download className="text-slate-700 hover:text-blue-800">PDF ↓</a>
                </div>
              </div>
            ))}
          </div>

          <GuideCta />

          <p className="rounded-lg bg-slate-50 p-5 text-sm text-slate-600">
            These templates are free to use and adapt. They are a starting point, not legal advice. For the law behind them,
            see our <Link href="/dosh" className="text-blue-700 underline">DOSH guides</Link> and{' '}
            <Link href="/guides" className="text-blue-700 underline">compliance guides</Link>.
          </p>
        </div>
        <Footer />
      </main>
    </>
  );
}
