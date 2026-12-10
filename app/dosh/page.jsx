import Link from 'next/link';
import Footer from '../../components/shared/Footer';
import GuideCta from '../../components/guides/GuideCta';
import JsonLd from '../../components/guides/JsonLd';
import { regulations, recurringObligations, getRegulation, SITE_URL } from '../../lib/dosh/regulations';

const title = 'DOSH Compliance Guides: Kenya OSH Act & Legal Notices | Mvono Consultants';
const description =
  'Plain-language guides to Kenya’s DOSH requirements: the OSH Act 2007, Legal Notices 59, 50, 51, 79, 25, 24, 60 and 31, plus an annual compliance calendar.';

export const metadata = {
  title,
  description,
  keywords: [
    'DOSH Kenya',
    'DOSHS compliance',
    'DOSH legal notices',
    'OSH Act 2007 Kenya',
    'Kenya workplace safety regulations',
    'DOSH compliance calendar',
  ],
  alternates: { canonical: `${SITE_URL}/dosh` },
  openGraph: { title, description, url: `${SITE_URL}/dosh`, siteName: 'Mvono Consultants', type: 'website', locale: 'en_KE' },
  twitter: { card: 'summary', title, description },
};

const downloads = [
  {
    title: 'DOSH Annual Compliance Calendar',
    text: 'Every recurring DOSH obligation on one page, with space to record due dates.',
    href: '/downloads/dosh-annual-compliance-calendar.pdf',
  },
  {
    title: 'Fire Safety Readiness Checklist',
    text: 'Check your workplace against the Fire Risk Reduction Rules before your annual audit.',
    href: '/downloads/fire-safety-readiness-checklist.pdf',
  },
];

export default function DoshHubPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'DOSH Compliance Guides',
      description,
      url: `${SITE_URL}/dosh`,
      inLanguage: 'en-KE',
      publisher: { '@type': 'Organization', name: 'Mvono Consultants', url: SITE_URL },
      hasPart: regulations.map((r) => ({ '@type': 'Article', headline: r.title, url: `${SITE_URL}/dosh/${r.slug}` })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'DOSH Compliance Guides', item: `${SITE_URL}/dosh` },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <main className="overflow-x-hidden bg-white">
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white pt-28 pb-16">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">DOSH Compliance Guides</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Kenya’s workplace safety laws in plain language: what each Legal Notice requires, how often, and where to find
              the official text.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-5xl !py-14">
          <section className="mb-16">
            <p className="text-lg text-slate-700 leading-relaxed max-w-3xl">
              The Directorate of Occupational Safety and Health Services (DOSHS) enforces the Occupational Safety and Health
              Act, 2007 and the rules made under it. Each guide below explains one of them: who it applies to, what it
              requires, the deadlines and the penalties, with links to the official text on Kenya Law.
            </p>
          </section>

          <section className="mb-16" aria-labelledby="guides-heading">
            <h2 id="guides-heading" className="text-3xl font-bold text-blue-900 mb-8">The guides</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {regulations.map((r) => (
                <Link
                  key={r.slug}
                  href={`/dosh/${r.slug}`}
                  className="block rounded-lg border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-blue-300 transition"
                >
                  <p className="text-sm font-medium text-blue-700 mb-1">{r.citation}</p>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{r.officialTitle}</h3>
                  <p className="text-slate-600">{r.intro}</p>
                  <span className="mt-4 inline-block font-semibold text-blue-700">Read the guide →</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="mb-16" aria-labelledby="calendar-heading">
            <h2 id="calendar-heading" className="text-3xl font-bold text-blue-900 mb-4">Annual DOSH compliance calendar</h2>
            <p className="text-lg text-slate-700 mb-6 max-w-3xl">
              The recurring obligations most workplaces have to keep track of. Which ones apply to you depends on your
              workforce, equipment and processes.
            </p>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-slate-700">
                <thead className="bg-slate-100 text-slate-900">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Obligation</th>
                    <th scope="col" className="px-4 py-3 font-semibold">How often</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Legal basis</th>
                  </tr>
                </thead>
                <tbody>
                  {recurringObligations.map((o) => (
                    <tr key={o.task} className="border-t border-slate-200">
                      <td className="px-4 py-3">
                        <Link href={`/dosh/${o.slug}`} className="text-blue-700 hover:underline">{o.task}</Link>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">{o.frequency}</td>
                      <td className="px-4 py-3">{o.basis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-16" aria-labelledby="downloads-heading">
            <h2 id="downloads-heading" className="text-3xl font-bold text-blue-900 mb-6">Free downloads</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {downloads.map((d) => (
                <a key={d.href} href={d.href} download className="block rounded-lg border border-slate-200 bg-slate-50 p-6 hover:border-blue-300 hover:shadow-md transition">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{d.title}</h3>
                  <p className="text-slate-600 mb-4">{d.text}</p>
                  <span className="font-semibold text-blue-700">Download PDF ↓</span>
                </a>
              ))}
            </div>
          </section>

          <GuideCta />

          <p className="rounded-lg bg-slate-50 p-5 text-sm text-slate-600">
            These guides summarise the law for employers. They are not legal advice and do not replace the official text.
            {' '}See also our <Link href="/services" className="text-blue-700 underline">services</Link> and{' '}
            <Link href={`/dosh/${getRegulation('legal-notice-50-of-2022-osh-fees-regulations').slug}`} className="text-blue-700 underline">current DOSH fees</Link>.
          </p>
        </div>
        <Footer />
      </main>
    </>
  );
}
