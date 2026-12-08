import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '../../../components/shared/Footer';
import DoshCta from '../../../components/dosh/DoshCta';
import JsonLd from '../../../components/dosh/JsonLd';
import { regulations, getRegulation, SITE_URL, formatReviewDate } from '../../../lib/dosh/regulations';

export const dynamicParams = false;

export function generateStaticParams() {
  return regulations.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }) {
  const reg = getRegulation(params.slug);
  if (!reg) return {};
  const url = `${SITE_URL}/dosh/${reg.slug}`;
  return {
    title: reg.seoTitle,
    description: reg.metaDescription,
    keywords: reg.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: reg.seoTitle,
      description: reg.metaDescription,
      url,
      siteName: 'Mvono Consultants',
      type: 'article',
      locale: 'en_KE',
    },
    twitter: {
      card: 'summary',
      title: reg.seoTitle,
      description: reg.metaDescription,
    },
  };
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="mb-12 scroll-mt-28">
      <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-5">{title}</h2>
      {children}
    </section>
  );
}

function Ref({ children }) {
  if (!children) return null;
  return (
    <span className="ml-2 inline-block whitespace-nowrap rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 align-middle">
      {children}
    </span>
  );
}

export default function RegulationPage({ params }) {
  const reg = getRegulation(params.slug);
  if (!reg) notFound();

  const url = `${SITE_URL}/dosh/${reg.slug}`;
  const related = (reg.related || []).map(getRegulation).filter(Boolean);

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: reg.title,
      description: reg.metaDescription,
      url,
      mainEntityOfPage: url,
      dateModified: reg.lastReviewed,
      inLanguage: 'en-KE',
      about: { '@type': 'Legislation', name: reg.officialTitle, legislationIdentifier: reg.citation, legislationJurisdiction: 'KE' },
      author: { '@type': 'Organization', name: 'Mvono Consultants', url: SITE_URL },
      publisher: {
        '@type': 'Organization',
        name: 'Mvono Consultants',
        url: SITE_URL,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon_io/android-chrome-512x512.png` },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'DOSH Compliance Guides', item: `${SITE_URL}/dosh` },
        { '@type': 'ListItem', position: 3, name: reg.shortTitle, item: url },
      ],
    },
  ];
  if (reg.faqs?.length) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: reg.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return (
    <>
      <JsonLd data={schema} />
      <main className="overflow-x-hidden bg-white">
        {/* Hero */}
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white pt-28 pb-14">
          <div className="container mx-auto px-4 max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-sm text-blue-200 mb-6">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/dosh" className="hover:text-white">DOSH Compliance Guides</Link>
              <span className="mx-2">/</span>
              <span className="text-white">{reg.shortTitle}</span>
            </nav>
            <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-blue-100 mb-4">
              {reg.citation}
            </p>
            <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-tight">{reg.title}</h1>
            <p className="text-lg md:text-xl text-blue-100">{reg.intro}</p>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-4xl py-12">
          {/* At a glance */}
          <div className="grid gap-4 sm:grid-cols-2 mb-12">
            {reg.atAGlance.map((item) => (
              <div key={item.label} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-medium uppercase tracking-wide text-slate-500">{item.label}</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>

          {reg.notice && (
            <div className="mb-12 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-5 text-amber-900">
              <p className="font-semibold mb-1">{reg.notice.title}</p>
              <p>{reg.notice.text}</p>
            </div>
          )}

          <Section id="who" title="Who it applies to">
            {reg.appliesTo.map((p, i) => (
              <p key={i} className="text-slate-700 text-lg leading-relaxed mb-4">{p}</p>
            ))}
          </Section>

          {reg.requirementGroups.map((group) => (
            <Section key={group.id} id={group.id} title={group.title}>
              {group.intro && <p className="text-slate-700 text-lg leading-relaxed mb-5">{group.intro}</p>}
              {group.items && (
                <ul className="space-y-3">
                  {group.items.map((item, i) => (
                    <li key={i} className="flex items-start text-slate-700 text-lg leading-relaxed">
                      <span className="text-green-600 mr-3 mt-1 shrink-0" aria-hidden="true">✓</span>
                      <span>
                        {item.text}
                        <Ref>{item.ref}</Ref>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {group.table && (
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-slate-700">
                    <thead className="bg-slate-100 text-slate-900">
                      <tr>
                        {group.table.head.map((h) => (
                          <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {group.table.rows.map((row, i) => (
                        <tr key={i} className="border-t border-slate-200">
                          {row.map((cell, j) => (
                            <td key={j} className="px-4 py-3 align-top">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {group.table.note && (
                    <p className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">{group.table.note}</p>
                  )}
                </div>
              )}
            </Section>
          ))}

          {reg.penalties && (
            <Section id="penalties" title="Penalties">
              {reg.penalties.map((p, i) => (
                <p key={i} className="text-slate-700 text-lg leading-relaxed mb-4">
                  {p.text}
                  <Ref>{p.ref}</Ref>
                </p>
              ))}
            </Section>
          )}

          {reg.forms?.length > 0 && (
            <Section id="forms" title="DOSHS forms and online services">
              <ul className="space-y-3">
                {reg.forms.map((f) => (
                  <li key={f.name} className="text-slate-700 text-lg">
                    <span className="font-semibold text-slate-900">{f.name}</span> — {f.purpose}
                    {f.url && (
                      <>
                        {' '}
                        <a href={f.url} className="text-blue-700 underline hover:text-blue-900" target="_blank" rel="noopener noreferrer">
                          Official link
                        </a>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <DoshCta service={reg.service} />

          {reg.faqs?.length > 0 && (
            <Section id="faq" title="Frequently asked questions">
              <div className="divide-y divide-slate-200 rounded-lg border border-slate-200">
                {reg.faqs.map((f) => (
                  <details key={f.q} className="group p-5">
                    <summary className="cursor-pointer list-none text-lg font-semibold text-slate-900 flex justify-between items-start gap-4">
                      <span>{f.q}</span>
                      <span className="text-blue-700 group-open:rotate-45 transition-transform text-2xl leading-none" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-3 text-slate-700 leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </Section>
          )}

          <Section id="sources" title="Official sources">
            <ul className="space-y-2">
              {reg.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} className="text-blue-700 underline hover:text-blue-900" target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </Section>

          {related.length > 0 && (
            <Section id="related" title="Related DOSH guides">
              <div className="grid gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <Link key={r.slug} href={`/dosh/${r.slug}`} className="block rounded-lg border border-slate-200 p-5 hover:border-blue-300 hover:shadow-md transition">
                    <p className="text-sm text-slate-500">{r.citation}</p>
                    <p className="font-semibold text-blue-900">{r.shortTitle}</p>
                  </Link>
                ))}
              </div>
            </Section>
          )}

          <p className="mt-12 rounded-lg bg-slate-50 p-5 text-sm text-slate-600">
            This guide summarises the law in plain language for employers. It is not legal advice and does not replace the
            official text. Last reviewed {formatReviewDate(reg.lastReviewed)} by Mvono Consultants. If you spot a change in the
            law, please{' '}
            <Link href="/contact" className="text-blue-700 underline">let us know</Link>.
          </p>
        </div>
        <Footer />
      </main>
    </>
  );
}
