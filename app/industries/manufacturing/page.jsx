import Link from 'next/link';
import Image from 'next/image';
import Footer from '../../../components/shared/Footer';
import GuideCta from '../../../components/guides/GuideCta';
import JsonLd from '../../../components/guides/JsonLd';
import { SITE_URL } from '../../../lib/site';
import { templates } from '../../../lib/templates/templates';

const url = `${SITE_URL}/industries/manufacturing`;
const title = 'Factory Safety, Energy & Compliance Consultants Kenya | Mvono Consultants';
const description =
  'Safety audits, fire safety audits, statutory inspection of boilers, pressure vessels and lifting equipment, energy audits and NEMA compliance for Kenyan factories.';

export const metadata = {
  title,
  description,
  keywords: [
    'factory safety audit Kenya',
    'manufacturing compliance Kenya',
    'statutory inspection boilers Kenya',
    'pressure vessel inspection Kenya',
    'industrial energy audit Kenya',
    'DOSH compliance manufacturing',
  ],
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: 'Mvono Consultants', type: 'website', locale: 'en_KE' },
  twitter: { card: 'summary', title, description },
};

const services = [
  {
    name: 'Safety and health audits',
    text: 'The annual audit every workplace needs under the OSH Act, covering machinery guarding, hazardous substances, noise, manual handling, records and your safety management system.',
    guide: '/dosh/occupational-safety-and-health-act-2007',
  },
  {
    name: 'Fire safety audits and training',
    text: 'Annual fire safety audits under the Fire Risk Reduction Rules, fire risk assessments for production areas and stores, and training for your firefighting teams.',
    guide: '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules',
  },
  {
    name: 'Statutory inspection of plant',
    text: 'Examination of boilers, steam and air receivers, cranes, hoists and lifting tackle at the intervals the OSH Act sets, with non-destructive testing where needed.',
    guide: '/dosh/occupational-safety-and-health-act-2007',
  },
  {
    name: 'Energy audits',
    text: 'Energy audits for factories using more than 180,000 kWh a year, which must be audited at least every four years under the 2025 Energy Management Regulations.',
    guide: '/guides/energy-management-regulations-2025',
  },
  {
    name: 'Environmental compliance',
    text: 'Environmental impact assessments for new plants and expansions, and annual environmental audits for operating factories.',
    guide: '/guides/environmental-audit-kenya',
  },
  {
    name: 'First aid and safety training',
    text: 'First aider training and certification, and practical safety training for supervisors and workers.',
    guide: '/dosh/legal-notice-79-of-2024-first-aid-in-the-workplace-regulations',
  },
];

const calendar = [
  ['Renew workplace registration with DOSHS', 'Every year', '/dosh/legal-notice-51-of-2022-registration-of-workplace-premises'],
  ['Safety and health audit', 'At least every 12 months', '/dosh/occupational-safety-and-health-act-2007'],
  ['Fire safety audit', 'At least every 12 months', '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules'],
  ['Examine hoists, lifts, chains and lifting tackle', 'At least every 6 months', '/dosh/occupational-safety-and-health-act-2007'],
  ['Examine cranes and steam boilers', 'At least every 12 months', '/dosh/occupational-safety-and-health-act-2007'],
  ['Examine steam and air receivers', 'At least every 24 months', '/dosh/occupational-safety-and-health-act-2007'],
  ['Medical examinations of workers exposed to noise, dust or chemicals', 'As the Rules require', '/dosh/legal-notice-24-of-2005-medical-examination-rules'],
  ['Noise survey where machinery is loud', 'When noise may exceed the limits', '/dosh/legal-notice-25-of-2005-noise-prevention-and-control-rules'],
  ['Environmental audit report to NEMA', 'Every year', '/guides/environmental-audit-kenya'],
  ['Energy audit (above 180,000 kWh a year)', 'At least every 4 years', '/guides/energy-management-regulations-2025'],
];

// Manufacturing and industrial clients already shown on the home page.
const clients = [
  ['Unga Group', '/logos/unga-group-logo.png'],
  ['Tata Chemicals', '/logos/tata-chemicals-logo.png'],
  ['Bamburi Cement', '/logos/bamburi-cement-logo.png'],
  ['National Cement', '/logos/national-cement-logo.png'],
  ['Saint Gobain', '/logos/saint-gobain-logo.png'],
  ['Empire Glass', '/logos/empire-glass-logo.png'],
  ['Line Plast', '/logos/linePlast-logo.png'],
  ['Wire Products', '/logos/wire-products-logo.png'],
  ['Alloy Castings', '/logos/alloy-castings-logo.png'],
  ['Kens Metal', '/logos/kens-metal-logo.png'],
  ['Royal Converters Kenya', '/logos/royal-converters-kenya-logo.jpg'],
  ['Welding Alloys', '/logos/welding-alloys-logo.png'],
];

const faqs = [
  {
    q: 'Which inspections does a factory in Kenya need?',
    a: 'Most factories need an annual workplace registration renewal, an annual safety and health audit, an annual fire safety audit, and statutory examination of plant: hoists and lifting tackle every 6 months, cranes and steam boilers every 12 months, and steam and air receivers every 24 months.',
  },
  {
    q: 'Does my factory need an energy audit?',
    a: 'If it uses more than 180,000 kWh of electrical and thermal energy a year, yes. Under the Energy (Energy Management) Regulations, 2025 it must have an energy audit by a licensed auditor at least once every four years.',
  },
  {
    q: 'Who can examine boilers and pressure vessels?',
    a: 'A plant examiner approved in writing by the Director of Occupational Safety and Health Services. Examination reports are entered in the general register.',
  },
];

export default function ManufacturingPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Safety, energy and compliance services for manufacturers',
      description,
      url,
      areaServed: { '@type': 'Country', name: 'Kenya' },
      audience: { '@type': 'BusinessAudience', name: 'Manufacturers and industrial plants' },
      provider: { '@type': 'Organization', name: 'Mvono Consultants', url: SITE_URL, telephone: '+254701868849' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services for manufacturers',
        itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.text } })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Manufacturing', item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <main className="overflow-x-hidden bg-white">
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white pt-28 pb-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-sm text-blue-200 mb-6">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-white">Manufacturing</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Safety, Energy and Compliance for Kenyan Factories</h1>
            <p className="text-xl text-blue-100 max-w-3xl mb-8">
              Audits, statutory inspections and training that keep your plant running, your people safe and DOSHS, NEMA and
              EPRA satisfied. Trusted by manufacturers across Kenya since 2009.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50">Request a quote</Link>
              <a href="tel:+254701868849" className="rounded-lg border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10">Call +254 701 868 849</a>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-5xl !py-14">
          <section className="mb-16" aria-labelledby="services-heading">
            <h2 id="services-heading" className="text-3xl font-bold text-blue-900 mb-4">What we do for manufacturers</h2>
            <p className="text-lg text-slate-700 mb-8 max-w-3xl">
              Factories carry more compliance obligations than almost any other workplace: heavy machinery, pressure plant,
              chemicals, noise, fire loads and high energy use. We cover them under one roof.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {services.map((s) => (
                <div key={s.name} className="rounded-lg border border-slate-200 p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{s.name}</h3>
                  <p className="text-slate-600 mb-4">{s.text}</p>
                  <Link href={s.guide} className="font-semibold text-blue-700 hover:underline">What the law requires →</Link>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16" aria-labelledby="calendar-heading">
            <h2 id="calendar-heading" className="text-3xl font-bold text-blue-900 mb-4">A factory’s compliance calendar</h2>
            <p className="text-lg text-slate-700 mb-6 max-w-3xl">
              The recurring obligations most Kenyan manufacturers have to track. Which apply to you depends on your plant,
              processes and energy use.
            </p>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-slate-700">
                <thead className="bg-slate-100 text-slate-900">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Obligation</th>
                    <th scope="col" className="px-4 py-3 font-semibold">How often</th>
                  </tr>
                </thead>
                <tbody>
                  {calendar.map(([task, freq, href]) => (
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

          <section className="mb-16" aria-labelledby="clients-heading">
            <h2 id="clients-heading" className="text-3xl font-bold text-blue-900 mb-8">Manufacturers we work with</h2>
            <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
              {clients.map(([name, logo]) => (
                <li key={name} className="flex h-32 flex-col items-center justify-center rounded-lg border border-slate-200 p-4">
                  <div className="relative h-16 w-full">
                    <Image src={logo} alt={`${name} logo`} fill sizes="200px" className="object-contain" />
                  </div>
                  <span className="mt-2 text-center text-sm text-slate-600">{name}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-16" aria-labelledby="templates-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
              <h2 id="templates-heading" className="text-3xl font-bold text-blue-900">Free templates for your plant</h2>
              <Link href="/templates" className="font-semibold text-blue-700 hover:underline">All templates →</Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {templates
                .filter((t) => ['risk-assessment-template', 'job-safety-analysis-template', 'incident-report-form'].includes(t.slug))
                .map((t) => (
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
              {faqs.map((f) => (
                <details key={f.q} className="rounded-lg border border-slate-200 p-5">
                  <summary className="cursor-pointer text-lg font-semibold text-slate-900">{f.q}</summary>
                  <p className="mt-3 text-slate-700 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <GuideCta service={{ heading: 'Is your factory’s compliance up to date?', text: 'Tell us about your plant and we will tell you which audits and inspections are due, and take care of them.' }} />
        </div>
        <Footer />
      </main>
    </>
  );
}
