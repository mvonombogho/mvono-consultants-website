import Link from 'next/link';
import Image from 'next/image';
import Footer from '../shared/Footer';
import GuideCta from '../guides/GuideCta';
import JsonLd from '../guides/JsonLd';
import { SITE_URL } from '../../lib/site';
import { templates } from '../../lib/templates/templates';

export function industryMetadata(ind) {
  const url = `${SITE_URL}/industries/${ind.slug}`;
  return {
    title: ind.seoTitle,
    description: ind.metaDescription,
    keywords: ind.keywords,
    alternates: { canonical: url },
    openGraph: { title: ind.seoTitle, description: ind.metaDescription, url, siteName: 'Mvono Consultants', type: 'website', locale: 'en_KE' },
    twitter: { card: 'summary', title: ind.seoTitle, description: ind.metaDescription },
  };
}

export default function IndustryPage({ industry: ind }) {
  const url = `${SITE_URL}/industries/${ind.slug}`;
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: ind.serviceName,
      description: ind.metaDescription,
      url,
      areaServed: { '@type': 'Country', name: 'Kenya' },
      audience: { '@type': 'BusinessAudience', name: ind.audience },
      provider: { '@type': 'Organization', name: 'Mvono Consultants', url: SITE_URL, telephone: '+254701868849' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: ind.servicesTitle,
        itemListElement: ind.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.text } })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Industries', item: `${SITE_URL}/industries` },
        { '@type': 'ListItem', position: 3, name: ind.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: ind.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
  const tpl = templates.filter((t) => ind.templates.includes(t.slug));

  return (
    <>
      <JsonLd data={schema} />
      <main className="overflow-x-hidden bg-white">
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white pt-28 pb-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-sm text-blue-200 mb-6">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/industries" className="hover:text-white">Industries</Link>
              <span className="mx-2">/</span>
              <span className="text-white">{ind.name}</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{ind.title}</h1>
            <p className="text-xl text-blue-100 max-w-3xl mb-8">{ind.intro}</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50">Request a quote</Link>
              <a href="tel:+254701868849" className="rounded-lg border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10">Call +254 701 868 849</a>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-5xl !py-14">
          <section className="mb-16" aria-labelledby="services-heading">
            <h2 id="services-heading" className="text-3xl font-bold text-blue-900 mb-4">{ind.servicesTitle}</h2>
            <p className="text-lg text-slate-700 mb-8 max-w-3xl">{ind.servicesIntro}</p>
            <div className="grid gap-6 md:grid-cols-2">
              {ind.services.map((s) => (
                <div key={s.name} className="rounded-lg border border-slate-200 p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{s.name}</h3>
                  <p className="text-slate-600 mb-4">{s.text}</p>
                  <Link href={s.guide} className="font-semibold text-blue-700 hover:underline">What the law requires →</Link>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16" aria-labelledby="calendar-heading">
            <h2 id="calendar-heading" className="text-3xl font-bold text-blue-900 mb-4">{ind.calendarTitle}</h2>
            <p className="text-lg text-slate-700 mb-6 max-w-3xl">{ind.calendarIntro}</p>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-slate-700">
                <thead className="bg-slate-100 text-slate-900">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Obligation</th>
                    <th scope="col" className="px-4 py-3 font-semibold">How often</th>
                  </tr>
                </thead>
                <tbody>
                  {ind.calendar.map(([task, freq, href]) => (
                    <tr key={task} className="border-t border-slate-200">
                      <td className="px-4 py-3"><Link href={href} className="text-blue-700 hover:underline">{task}</Link></td>
                      <td className="px-4 py-3">{freq}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-slate-600">
              Download the full <a href="/downloads/dosh-annual-compliance-calendar.pdf" download className="text-blue-700 underline">DOSH annual compliance calendar (PDF)</a>.
            </p>
          </section>

          {ind.clients?.length > 0 && (
            <section className="mb-16" aria-labelledby="clients-heading">
              <h2 id="clients-heading" className="text-3xl font-bold text-blue-900 mb-8">{ind.clientsTitle}</h2>
              <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
                {ind.clients.map(([name, logo]) => (
                  <li key={name} className="flex h-32 flex-col items-center justify-center rounded-lg border border-slate-200 p-4">
                    <div className="relative h-16 w-full">
                      <Image src={logo} alt={`${name} logo`} fill sizes="200px" className="object-contain" />
                    </div>
                    <span className="mt-2 text-center text-sm text-slate-600">{name}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mb-16" aria-labelledby="templates-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
              <h2 id="templates-heading" className="text-3xl font-bold text-blue-900">{ind.templatesTitle}</h2>
              <Link href="/templates" className="font-semibold text-blue-700 hover:underline">All templates →</Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {tpl.map((t) => (
                <Link key={t.slug} href={`/templates/${t.slug}`} className="block rounded-lg border border-slate-200 bg-slate-50 p-5 hover:border-blue-300 hover:shadow-md transition">
                  <h3 className="font-semibold text-slate-900">{t.name}</h3>
                  <p className="text-sm text-slate-600 mt-1">{t.summary}</p>
                </Link>
              ))}
            </div>
          </section>

          <section className="mb-16" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-3xl font-bold text-blue-900 mb-6">Frequently asked questions</h2>
            <div className="space-y-4">
              {ind.faqs.map((f) => (
                <details key={f.q} className="rounded-lg border border-slate-200 p-5">
                  <summary className="cursor-pointer text-lg font-semibold text-slate-900">{f.q}</summary>
                  <p className="mt-3 text-slate-700 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <GuideCta service={ind.cta} />

          {ind.others?.length > 0 && (
            <p className="text-slate-600">
              Other industries we serve:{' '}
              {ind.others.map((o, i) => (
                <span key={o.slug}>
                  {i > 0 && ', '}
                  <Link href={`/industries/${o.slug}`} className="text-blue-700 underline">{o.name}</Link>
                </span>
              ))}
              .
            </p>
          )}
        </div>
        <Footer />
      </main>
    </>
  );
}
