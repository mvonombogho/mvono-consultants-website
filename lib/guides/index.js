// One index over every guide on the site, so pages can link to each other
// across sections (/dosh, /guides).
import { regulations } from '../dosh/regulations.js';
import { guides } from './guides.js';

export const SECTIONS = {
  dosh: { name: 'DOSH Compliance Guides', href: '/dosh' },
  guides: { name: 'Compliance Guides', href: '/guides' },
};

export const CATEGORIES = [
  { key: 'osh', name: 'Occupational safety and health (DOSH)', blurb: 'The OSH Act 2007 and the Legal Notices DOSHS enforces.', href: '/dosh', linkText: 'All DOSH guides' },
  { key: 'energy', name: 'Energy', blurb: 'Energy audits and energy management for large energy users.' },
  { key: 'environment', name: 'Environment (NEMA)', blurb: 'Environmental impact assessments and environmental audits.' },
  { key: 'labour', name: 'Work injury and compensation', blurb: 'Employer duties when workers are injured or fall ill.' },
  { key: 'buildings', name: 'Buildings and fire', blurb: 'Fire safety in the design and construction of buildings.' },
  { key: 'standards', name: 'International standards', blurb: 'ISO management systems, NFPA and ILO conventions, explained for Kenyan organisations.' },
];

const withSection = (list, key) =>
  list.map((g) => ({ ...g, sectionKey: key, section: SECTIONS[key], href: `${SECTIONS[key].href}/${g.slug}`, category: g.category || 'osh' }));

export const allGuides = [...withSection(regulations, 'dosh'), ...withSection(guides, 'guides')];

export function getGuide(slug) {
  return allGuides.find((g) => g.slug === slug);
}

export function guidesIn(sectionKey) {
  return allGuides.filter((g) => g.sectionKey === sectionKey);
}
