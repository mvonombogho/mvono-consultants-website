import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '../../../components/shared/Footer';
import GuideCta from '../../../components/guides/GuideCta';
import JsonLd from '../../../components/guides/JsonLd';
import { templates, getTemplate } from '../../../lib/templates/templates';
import { SITE_URL } from '../../../lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }) {
  const t = getTemplate(params.slug);
  if (!t) return {};
  const url = `${SITE_URL}/templates/${t.slug}`;
  return {
    title: t.seoTitle,
    description: t.metaDescription,
    keywords: t.keywords,
    alternates: { canonical: url },
    openGraph: { title: t.seoTitle, description: t.metaDescription, url, siteName: 'Mvono Consultants', type: 'article', locale: 'en_KE' },
    twitter: { card: 'summary', title: t.seoTitle, description: t.metaDescription },
  };
}

// What the template contains, for the page preview.
function contents(doc) {
  return doc.filter((b) => b.h).map((b) => b.h);
}

export default function TemplatePage({ params }) {
  const t = getTemplate(params.slug);
  if (!t) notFound();
  const url = `${SITE_URL}/templates/${t.slug}`;
  const docx = `/downloads/templates/${t.slug}.docx`;
  const pdf = `/downloads/templates/${t.slug}.pdf`;
  const others = templates.filter((o) => o.slug !== t.slug);

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'DigitalDocument',
      name: t.name,
      description: t.metaDescription,
      url,
      inLanguage: 'en-KE',
      isAccessibleForFree: true,
      encoding: [
        { '@type': 'MediaObject', contentUrl: `${SITE_URL}${docx}`, encodingFormat: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
        { '@type': 'MediaObject', contentUrl: `${SITE_URL}${pdf}`, encodingFormat: 'application/pdf' },
      ],
      publisher: { '@type': 'Organization', name: 'Mvono Consultants', url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Free Templates', item: `${SITE_URL}/templates` },
        { '@type': 'ListItem', position: 3, name: t.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <main className="overflow-x-hidden bg-white">
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white pt-28 pb-14">
          <div className="container mx-auto px-4 max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-sm text-blue-200 mb-6">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/templates" className="hover:text-white">Free Templates</Link>
              <span className="mx-2">/</span>
              <span className="text-white">{t.name}</span>
            </nav>
            <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-blue-100 mb-4">Free template · Word and PDF</p>
            <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-tight">{t.name}</h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8">{t.intro}</p>
            <div className="flex flex-wrap gap-4">
              <a href={docx} download className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50">Download Word (.docx)</a>
              <a href={pdf} download className="rounded-lg border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10">Download PDF</a>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-4xl !py-12">
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">What the template includes</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {contents(t.document).map((h) => (
                <li key={h} className="flex items-start rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-700">
                  <span className="text-green-600 mr-3 shrink-0" aria-hidden="true">✓</span>{h}
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">The law behind it</h2>
            <ul className="space-y-3">
              {t.legalBasis.map((l, i) => (
                <li key={i} className="text-lg leading-relaxed text-slate-700">
                  {l.text}{' '}
                  {l.href && <Link href={l.href} className="text-blue-700 underline whitespace-nowrap">Read the guide</Link>}
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">How to use it</h2>
            <ol className="space-y-3 list-decimal pl-6 text-lg leading-relaxed text-slate-700">
              {t.howTo.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">Frequently asked questions</h2>
            <div className="space-y-4">
              {t.faqs.map((f) => (
                <details key={f.q} className="rounded-lg border border-slate-200 p-5">
                  <summary className="cursor-pointer text-lg font-semibold text-slate-900">{f.q}</summary>
                  <p className="mt-3 text-slate-700 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <GuideCta />

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-blue-900 mb-5">More free templates</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <Link key={o.slug} href={`/templates/${o.slug}`} className="block rounded-lg border border-slate-200 p-4 hover:border-blue-300 hover:shadow-md transition">
                  <p className="font-semibold text-slate-900">{o.name}</p>
                  <p className="text-sm text-slate-600 mt-1">{o.summary}</p>
                </Link>
              ))}
            </div>
          </section>

          <p className="rounded-lg bg-slate-50 p-5 text-sm text-slate-600">
            This template is free to use and adapt. It is a starting point, not legal advice, and does not replace any form
            prescribed by DOSHS or another authority.
          </p>
        </div>
        <Footer />
      </main>
    </>
  );
}
