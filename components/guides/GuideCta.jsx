import Link from 'next/link';

export default function GuideCta({ service }) {
  return (
    <div className="mb-12 rounded-xl bg-gradient-to-br from-blue-900 to-slate-900 p-8 text-white">
      <h2 className="text-2xl font-bold mb-3">{service?.heading || 'Need help getting compliant?'}</h2>
      <p className="text-blue-100 text-lg mb-6">
        {service?.text ||
          'Mvono Consultants has helped Kenyan workplaces meet DOSH requirements since 2009. Talk to us about audits, inspections and training.'}
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/contact" className="inline-block rounded-md bg-white px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50 transition-colors">
          Request a quote
        </Link>
        <a href="tel:+254701868849" className="inline-block rounded-md border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10 transition-colors">
          Call +254 701 868 849
        </a>
      </div>
    </div>
  );
}
