// Guides outside the DOSH series, served at /guides/<slug>.
//
// Same shape as the entries in lib/dosh/regulations.js, plus `category` (a key
// of CATEGORIES in ./index.js). Set `legislation: false` for standards that are
// not law. Keep statements to what the official text supports; give a
// section/rule number only where it has been checked. Update `lastReviewed`
// whenever a page is re-checked.

const REVIEWED = '2026-12-08';

const KL = {
  energyRegs2025: 'https://new.kenyalaw.org/akn/ke/act/ln/2025/18/eng@2025-02-07',
  energyAct2019: 'https://new.kenyalaw.org/akn/ke/act/2019/1',
  emca: 'https://new.kenyalaw.org/akn/ke/act/1999/8/eng@2022-12-31',
  eiaRegs2003: 'https://new.kenyalaw.org/akn/ke/act/ln/2003/101/eng@2022-12-31',
  ln31of2019: 'https://kenyalaw.org/kl/fileadmin/pdfdownloads/LegalNotices/2019/LN31_2019.pdf',
  wiba: 'https://new.kenyalaw.org/akn/ke/act/2007/13/eng@2022-12-31',
  buildingCode: 'https://kenyalaw.org/kl/fileadmin/pdfdownloads/LegalNotices/2024/LN47_2024.pdf',
  oshAct: 'https://new.kenyalaw.org/akn/ke/act/2007/15/eng@2022-12-31',
};

export const guides = [
  // =========================================================== ENERGY
  {
    slug: 'energy-management-regulations-2025',
    category: 'energy',
    shortTitle: 'Energy Management Regulations, 2025',
    citation: 'Legal Notice No. 18 of 2025',
    officialTitle: 'Energy (Energy Management) Regulations, 2025',
    title: 'Energy (Energy Management) Regulations, 2025: Energy Audits for Designated Facilities',
    seoTitle: 'Energy Management Regulations 2025 Kenya (LN 18/2025) Explained | Mvono Consultants',
    metaDescription:
      'Kenya’s Energy (Energy Management) Regulations 2025: who is a designated facility, energy managers, audits every 4 years, investment plans and EPRA reporting.',
    keywords: [
      'Energy Management Regulations 2025 Kenya',
      'Legal Notice 18 of 2025',
      'energy audit regulations Kenya',
      'EPRA energy audit',
      'designated facility 180,000 kWh',
      'energy manager Kenya',
    ],
    intro:
      'If your factory, hotel, hospital or office block uses a lot of energy, EPRA expects you to manage it. The 2025 Regulations replaced the 2012 rules and changed the audit cycle. Here is what they require.',
    atAGlance: [
      { label: 'In force', value: '7 February 2025' },
      { label: 'Regulator', value: 'Energy and Petroleum Regulatory Authority (EPRA)' },
      { label: 'Applies to', value: 'Facilities using more than 180,000 kWh of energy a year' },
      { label: 'Energy audit', value: 'At least once every four years' },
    ],
    notice: {
      title: 'The 2012 Regulations have been repealed',
      text: 'The Energy (Energy Management) Regulations, 2012 (Legal Notice 102 of 2012) no longer apply. Many websites still quote the old three-year audit cycle: under the 2025 Regulations the audit is due at least once every four years.',
    },
    appliesTo: [
      'The Regulations apply to “designated facilities”: commercial, industrial and institutional facilities whose combined thermal and electrical energy consumption is more than 180,000 kWh a year. Thermal energy counts, so fuel and steam use is added to electricity.',
      'As a rough guide, 180,000 kWh a year of electricity alone is about 15,000 kWh a month. Many manufacturers, hotels, hospitals, large schools and office buildings are above the threshold once fuel is included.',
    ],
    requirementGroups: [
      {
        id: 'management',
        title: 'Energy management in the facility',
        items: [
          { text: 'Engage the services of an energy manager to coordinate the facility’s energy efficiency and conservation programmes.' },
          { text: 'Appoint an energy management committee.' },
          { text: 'Prepare an energy management policy and submit it to the Authority. EPRA reviews it and approves it, or rejects it with reasons, within 30 days.' },
          { text: 'Keep records of energy consumption for at least five years.' },
        ],
      },
      {
        id: 'audit',
        title: 'Energy audits',
        items: [
          { text: 'Have an energy audit carried out at least once every four years.' },
          { text: 'Use a licensed energy auditor, energy audit firm or energy service company. The facility’s own energy manager may not audit the facility.' },
          { text: 'Submit the energy audit report to the Authority within one month of the audit.' },
          { text: 'EPRA, or its agents, may carry out a quality-control audit of the facility on at least five days’ notice.' },
        ],
      },
      {
        id: 'implementation',
        title: 'Acting on the audit',
        table: {
          head: ['Step', 'Deadline'],
          rows: [
            ['Prepare an energy investment plan from the audit recommendations and file it with EPRA', 'Within 6 months of the audit report being approved'],
            ['Achieve at least 50% of the energy savings recommended in the audit', 'Within 3 years of submitting the investment plan'],
            ['Report progress on implementation to EPRA', 'Every year'],
          ],
          note: 'The target is 50% of the recommended energy savings, not 50% of the number of recommendations.',
        },
      },
    ],
    penalties: [
      { text: 'Failing to engage an energy manager, or denying EPRA access to the facility, is an offence carrying a fine of up to KSh 1,000,000, imprisonment of up to six months, or both.' },
    ],
    sources: [
      { label: 'Energy (Energy Management) Regulations, 2025 (LN 18 of 2025), Kenya Law', url: KL.energyRegs2025 },
      { label: 'Energy Act, 2019, Kenya Law', url: KL.energyAct2019 },
      { label: 'EPRA: regulations', url: 'https://www.epra.go.ke/extras/legal/web/site/regulations-public' },
    ],
    related: ['iso-50001-energy-management-systems', 'occupational-safety-and-health-act-2007'],
    service: {
      heading: 'Is your facility above 180,000 kWh a year?',
      text: 'Mvono Consultants carries out energy audits and helps designated facilities set up energy management, prepare investment plans and report to EPRA.',
    },
    faqs: [
      { q: 'How often is an energy audit required in Kenya?', a: 'Under the Energy (Energy Management) Regulations, 2025, a designated facility must have an energy audit carried out at least once every four years. The repealed 2012 Regulations required one every three years.' },
      { q: 'What is a designated facility?', a: 'A commercial, industrial or institutional facility that uses more than 180,000 kWh of thermal and electrical energy combined in a year.' },
      { q: 'Who can carry out the energy audit?', a: 'A licensed energy auditor, energy audit firm or energy service company. The facility’s own energy manager is not allowed to audit it.' },
      { q: 'When must the audit report reach EPRA?', a: 'Within one month of the audit. An energy investment plan then follows within six months of the report being approved.' },
    ],
    legislation: true,
    lastReviewed: REVIEWED,
  },

  // =========================================================== ENVIRONMENT
  {
    slug: 'environmental-impact-assessment-kenya',
    category: 'environment',
    shortTitle: 'EIA in Kenya (NEMA)',
    citation: 'EMCA 1999, s.58; LN 101 of 2003; LN 31 & 32 of 2019',
    officialTitle: 'Environmental (Impact Assessment and Audit) Regulations, 2003',
    title: 'Environmental Impact Assessment (EIA) in Kenya: When You Need a NEMA Licence',
    seoTitle: 'EIA Kenya: NEMA Licence, Project Reports & Risk Categories | Mvono Consultants',
    metaDescription:
      'When a project in Kenya needs an EIA licence from NEMA: low, medium and high risk projects, summary project reports, EIA study reports and public participation.',
    keywords: [
      'EIA Kenya',
      'NEMA EIA licence',
      'environmental impact assessment Kenya',
      'summary project report NEMA',
      'Legal Notice 31 of 2019',
      'EIA regulations 2003 Kenya',
    ],
    intro:
      'Before you build, expand or start many kinds of projects in Kenya, you need an Environmental Impact Assessment licence from NEMA. Which report you need depends on how risky the project is.',
    atAGlance: [
      { label: 'Parent law', value: 'Environmental Management and Co-ordination Act, 1999 (EMCA)' },
      { label: 'Regulator', value: 'National Environment Management Authority (NEMA)' },
      { label: 'Project categories', value: 'Low, medium and high risk (LN 31 of 2019)' },
      { label: 'Done by', value: 'NEMA-registered and licensed EIA experts' },
    ],
    notice: {
      title: 'New regulations are pending',
      text: 'Replacement regulations gazetted in 2025 were withdrawn and annulled by the Senate in August 2025, and new draft regulations were still under consultation in 2026. Until new regulations are gazetted, the 2003 Regulations, as amended, continue to apply. We will update this guide when that changes.',
    },
    appliesTo: [
      'Section 58 of EMCA requires the proponent of any project listed in the Second Schedule to the Act to submit a project report to NEMA before financing, starting or carrying out the project, whatever other approvals or permits it has.',
      'Since 2019 the Second Schedule has sorted projects into low, medium and high risk (Legal Notice 31 of 2019). Examples include places of worship, dispensaries and boreholes (low risk); residential developments of up to 100 units and low-voltage power lines (medium risk); and high-voltage transmission lines and projects in forests or wetlands (high risk). Check the full lists in the Legal Notice for your project.',
    ],
    requirementGroups: [
      {
        id: 'which-report',
        title: 'Which report you need',
        table: {
          head: ['Project risk', 'What to submit to NEMA'],
          rows: [
            ['Low risk', 'Summary project report'],
            ['Medium risk', 'Summary project report. NEMA may then ask for a comprehensive project report if the project may have significant effects.'],
            ['High risk', 'Full EIA study report'],
          ],
          note: 'From the 2003 Regulations as amended by Legal Notice 32 of 2019.',
        },
      },
      {
        id: 'process',
        title: 'The EIA study process',
        items: [
          { text: 'The study and report are prepared by NEMA-registered experts holding a current practising licence.' },
          { text: 'The proponent seeks the views of the people likely to be affected, including at least three public meetings with affected parties and communities, advertised in advance.' },
          { text: 'NEMA publishes a notice inviting comments on the study report, and decides on the licence after considering them.' },
          { text: 'The licence may carry conditions. Breaching them, or starting a project without a licence, is an offence.' },
        ],
      },
      {
        id: 'after',
        title: 'After the licence',
        items: [
          { text: 'An EIA licence can only be transferred together with the project it was issued for. The old and new owners must jointly notify NEMA in writing within 30 days of the transfer.', ref: 'EMCA s.65' },
          { text: 'Once the project is running, annual environmental audits follow.' },
        ],
      },
    ],
    penalties: [
      { text: 'Failing to submit a project report or EIA study report, or knowingly giving false information, is an offence under EMCA. Fines run into millions of shillings and can be combined with imprisonment. NEMA can also stop a project that started without a licence.' },
    ],
    sources: [
      { label: 'Environmental Management and Co-ordination Act, 1999, Kenya Law', url: KL.emca },
      { label: 'Environmental (Impact Assessment and Audit) Regulations, 2003, Kenya Law', url: KL.eiaRegs2003 },
      { label: 'Legal Notices 31 and 32 of 2019 (NEMA copy)', url: 'https://nema.go.ke/wp-content/uploads/2024/09/Legal-Notice-No.-31-32-of-2019.pdf' },
      { label: 'NEMA: Environmental Impact Assessment', url: 'https://nema.go.ke/services/environment-impact-assessment-eia/' },
    ],
    related: ['environmental-audit-kenya', 'iso-14001-environmental-management-systems', 'national-building-code-2024-fire-safety'],
    service: {
      heading: 'Planning a project that needs NEMA approval?',
      text: 'Mvono Consultants prepares environmental impact assessments and project reports and guides you through the NEMA process.',
    },
    faqs: [
      { q: 'Which projects need an EIA licence in Kenya?', a: 'Projects listed in the Second Schedule to EMCA. Since Legal Notice 31 of 2019 they are grouped as low, medium and high risk. The category decides which report NEMA needs.' },
      { q: 'What is a summary project report?', a: 'The shorter report that low and medium risk projects submit to NEMA under the 2003 Regulations as amended in 2019. High-risk projects need a full EIA study report.' },
      { q: 'Who can carry out an EIA?', a: 'Experts and firms registered by NEMA and holding a current practising licence, which is renewed every year.' },
      { q: 'Have the 2003 EIA Regulations been replaced?', a: 'Not yet. Replacement regulations made in 2025 were annulled by the Senate, and new drafts were still under consultation in 2026. The 2003 Regulations, as amended, still apply.' },
    ],
    lastReviewed: REVIEWED,
  },

  {
    slug: 'environmental-audit-kenya',
    category: 'environment',
    shortTitle: 'Environmental audits (NEMA)',
    citation: 'EMCA 1999, s.68; LN 101 of 2003, Part V',
    officialTitle: 'Environmental (Impact Assessment and Audit) Regulations, 2003',
    title: 'Environmental Audits in Kenya: Initial Audits, Self-Audits and NEMA Reporting',
    seoTitle: 'Environmental Audit Kenya: NEMA Annual Audit Requirements | Mvono Consultants',
    metaDescription:
      'Kenya’s environmental audit requirements under EMCA and the 2003 Regulations: initial audits, annual self-audits, NEMA control audits and who can do them.',
    keywords: [
      'environmental audit Kenya',
      'NEMA annual environmental audit',
      'EMCA section 68',
      'environmental self audit Kenya',
      'NEMA control audit',
    ],
    intro:
      'An EIA looks at a project before it starts. An environmental audit checks how an operating facility is actually performing, and NEMA expects one every year.',
    atAGlance: [
      { label: 'Parent law', value: 'EMCA 1999, section 68' },
      { label: 'Regulator', value: 'National Environment Management Authority (NEMA)' },
      { label: 'How often', value: 'Annually, or as NEMA requires in writing' },
      { label: 'Done by', value: 'A NEMA-licensed lead expert (initial audit), then self-audits' },
    ],
    notice: {
      title: 'New regulations are pending',
      text: 'The 2025 regulations that would have replaced the audit rules were annulled in August 2025, and new drafts were still under consultation in 2026. The 2003 Regulations continue to apply until new ones are gazetted.',
    },
    appliesTo: [
      'Environmental audits apply to activities likely to have adverse environmental effects, including projects that were already running before the 2003 Regulations came into force.',
      'Under section 68 of EMCA, the owner or operator of a project must keep accurate records and report to NEMA every year on how far operations conform to the statements in the EIA, and take reasonable steps to deal with effects that were not foreseen.',
    ],
    requirementGroups: [
      {
        id: 'types',
        title: 'Types of environmental audit',
        table: {
          head: ['Audit', 'What it is', 'Who does it'],
          rows: [
            ['Initial environmental audit', 'A baseline study of the facility’s environmental performance', 'A NEMA-licensed expert'],
            ['Self-audit', 'The facility’s own periodic check against its baseline and environmental management plan', 'The facility, with its records available to NEMA'],
            ['Control audit', 'NEMA’s check of compliance or of a self-audit report', 'NEMA environmental inspectors'],
          ],
        },
      },
      {
        id: 'reporting',
        title: 'Reporting to NEMA',
        items: [
          { text: 'Submit an environmental audit report annually, or as NEMA requires in writing. NEMA’s own guidance gives 31 December as the annual deadline.' },
          { text: 'Keep records of environmental performance and how the environmental management plan is being implemented.' },
          { text: 'Environmental inspectors may enter the premises to check that operations conform to the EIA and audit reports.' },
        ],
      },
    ],
    sources: [
      { label: 'Environmental Management and Co-ordination Act, 1999, Kenya Law', url: KL.emca },
      { label: 'Environmental (Impact Assessment and Audit) Regulations, 2003, Kenya Law', url: KL.eiaRegs2003 },
      { label: 'NEMA: Environmental Audit', url: 'https://nema.go.ke/environmental-audit-ea/' },
      { label: 'NEMA: Compliance', url: 'https://nema.go.ke/compliance/' },
    ],
    related: ['environmental-impact-assessment-kenya', 'iso-14001-environmental-management-systems', 'energy-management-regulations-2025'],
    service: {
      heading: 'Is your annual environmental audit due?',
      text: 'Mvono Consultants carries out environmental audits for operating facilities and prepares the report for submission to NEMA.',
    },
    faqs: [
      { q: 'How often is an environmental audit required in Kenya?', a: 'Annually, or as NEMA requires in writing. Section 68 of EMCA requires operators to report to NEMA every year, and NEMA’s guidance gives 31 December as the deadline.' },
      { q: 'What is the difference between an EIA and an environmental audit?', a: 'An EIA is done before a project starts, to predict its effects. An environmental audit is done on an operating facility, to check its actual performance and compliance.' },
      { q: 'What is a NEMA control audit?', a: 'An audit NEMA carries out itself, when it considers it necessary, to check compliance or verify a facility’s self-audit report.' },
    ],
    lastReviewed: REVIEWED,
  },

  // =========================================================== LABOUR
  {
    slug: 'work-injury-benefits-act-2007',
    category: 'labour',
    shortTitle: 'WIBA, 2007',
    citation: 'Act No. 13 of 2007 (Cap. 236)',
    officialTitle: 'Work Injury Benefits Act, 2007',
    title: 'Work Injury Benefits Act (WIBA), 2007: Employer Duties When a Worker Is Hurt',
    seoTitle: 'WIBA Kenya 2007: Insurance, Accident Reporting & Compensation | Mvono Consultants',
    metaDescription:
      'Kenya’s Work Injury Benefits Act (WIBA) explained: compulsory WIBA insurance, reporting accidents within 7 days, the DOSH 1 form, claims and compensation.',
    keywords: [
      'WIBA Kenya',
      'Work Injury Benefits Act 2007',
      'WIBA insurance',
      'DOSH 1 form',
      'work injury compensation Kenya',
      'WIBA accident reporting',
    ],
    intro:
      'When a worker is injured or falls ill because of their work, WIBA decides who pays and how much. Every employer needs WIBA insurance and needs to know the reporting deadlines.',
    atAGlance: [
      { label: 'Administered by', value: 'Director of Occupational Safety and Health Services' },
      { label: 'Applies to', value: 'All employees, including government employees, except the armed forces' },
      { label: 'Insurance', value: 'Compulsory for every employer' },
      { label: 'Employer’s report', value: 'Within 7 days of learning of the accident' },
    ],
    appliesTo: [
      'WIBA applies to all employees, including those employed by the government, other than members of the armed forces. An “employee” is anyone employed for wages or a salary under a contract of service, including apprentices and indentured learners. Casual workers employed for something other than the employer’s trade or business are excluded.',
      'The Act was challenged in court soon after it was passed. The Court of Appeal (2017) and the Supreme Court (2019) upheld almost all of it, so it applies in full apart from the parts on Ministerial approval of insurers and exemptions.',
    ],
    requirementGroups: [
      {
        id: 'insurance',
        title: 'Compulsory insurance',
        items: [
          { text: 'Obtain and maintain an insurance policy covering your liability to employees under the Act.', ref: 's.7' },
          { text: 'Not having cover is an offence (see penalties below).' },
        ],
      },
      {
        id: 'reporting',
        title: 'Reporting accidents and diseases',
        items: [
          { text: 'The employer must report an accident to the Director in the prescribed form within seven days of receiving notice of it or learning that an employee was injured.', ref: 's.22' },
          { text: 'For a fatal accident, a copy of the notice must reach the Director within 24 hours.', ref: 's.21' },
          { text: 'The prescribed form is DOSH 1, “Notice by employer of an occupational accident or disease”. A medical practitioner completes one part of it.' },
          { text: 'The OSH Act has its own reporting duty for the same accident: see the OSH Act guide.' },
        ],
      },
      {
        id: 'compensation',
        title: 'Claims and compensation',
        items: [
          { text: 'A claim must be lodged within 12 months of the accident, or of the death.', ref: 's.26' },
          { text: 'Temporary disablement: periodical payments based on earnings while the disablement lasts, for up to 12 months.', ref: 's.28' },
          { text: 'Permanent disablement: calculated on 96 months’ earnings, scaled by the degree of disablement in the First Schedule, within minimum and maximum amounts set by the Cabinet Secretary.', ref: 's.30' },
          { text: 'Death: compensation is paid to dependants under the Act.', ref: 's.34' },
          { text: 'The employer pays reasonable medical expenses arising from the accident, up to the prescribed scale of fees.', ref: 's.47' },
        ],
      },
    ],
    penalties: [
      { text: 'Failing to insure is an offence carrying a fine of up to KSh 100,000, imprisonment of up to three months, or both, plus up to KSh 10,000 for each day the failure continues.', ref: 's.7' },
    ],
    forms: [
      { name: 'DOSH 1', purpose: 'Notice by employer of an occupational accident or disease', url: 'https://www.labour.go.ke/sites/default/files/2022-10/DOSH-1-Accident-Notification-form-2018.pdf' },
    ],
    sources: [
      { label: 'Work Injury Benefits Act, 2007, Kenya Law', url: KL.wiba },
      { label: 'Supreme Court: LSK v Attorney General, Petition 4 of 2019', url: 'https://new.kenyalaw.org/akn/ke/judgment/kesc/2019/16/eng@2019-12-03' },
    ],
    related: ['occupational-safety-and-health-act-2007', 'legal-notice-79-of-2024-first-aid-in-the-workplace-regulations', 'iso-45001-occupational-health-and-safety'],
    service: {
      heading: 'Want fewer injuries, and fewer claims?',
      text: 'Mvono Consultants helps employers prevent work injuries through risk assessments, safety audits and training, and investigates accidents when they happen.',
    },
    faqs: [
      { q: 'Is WIBA insurance compulsory in Kenya?', a: 'Yes. Section 7 of the Work Injury Benefits Act requires every employer to obtain and maintain insurance covering its liability to employees under the Act.' },
      { q: 'How soon must a work accident be reported under WIBA?', a: 'The employer must report it to the Director within seven days of learning of it, using form DOSH 1. For a fatal accident, a copy of the notice must reach the Director within 24 hours.' },
      { q: 'How is permanent disablement compensation calculated?', a: 'On the basis of 96 months’ earnings, scaled by the degree of disablement in the First Schedule to the Act, within minimum and maximum amounts set by the Cabinet Secretary.' },
      { q: 'How long does a worker have to claim?', a: 'Twelve months from the accident, or from the date of death.' },
    ],
    lastReviewed: REVIEWED,
  },

  // =========================================================== BUILDINGS
  {
    slug: 'national-building-code-2024-fire-safety',
    category: 'buildings',
    shortTitle: 'Building Code 2024: fire safety',
    citation: 'Legal Notice No. 47 of 2024',
    officialTitle: 'National Building Code, 2024',
    title: 'National Building Code 2024: Fire Safety Requirements for Buildings in Kenya',
    seoTitle: 'Kenya Building Code 2024 Fire Safety (LN 47/2024) Explained | Mvono Consultants',
    metaDescription:
      'Fire safety in Kenya’s National Building Code 2024 (LN 47 of 2024): escape routes, fire installations, evacuation instructions and the DOSH fire rules.',
    keywords: [
      'National Building Code 2024 Kenya',
      'Kenya building code fire safety',
      'Legal Notice 47 of 2024',
      'NCA building code',
      'fire escape requirements Kenya',
    ],
    intro:
      'Kenya’s National Building Code 2024 replaced the 1968 building by-laws. A whole part of it deals with fire safety: how buildings are designed so people can get out, and fires can be fought.',
    atAGlance: [
      { label: 'In force', value: '1 March 2025 (one year after publication)' },
      { label: 'Made under', value: 'National Construction Authority Act' },
      { label: 'Fire safety', value: 'Part XXI: Fire Safety and Fire Installations' },
      { label: 'Replaced', value: 'Local Government (Adoptive By-laws) (Building) Order, 1968' },
    ],
    appliesTo: [
      'The Code applies mainly to the design and construction of new buildings, and to alterations, extensions and changes of use of existing buildings. Building plans are approved by county governments, and county fire departments are among those that review them.',
      'Fire safety in a building that is already occupied as a workplace is also governed by the Fire Risk Reduction Rules (Legal Notice 59 of 2007) under the OSH Act, which require a fire safety policy, trained firefighting teams, equipment maintenance and an annual fire safety audit. The two work together: the Code covers how the building is built, the Rules cover how it is run.',
    ],
    requirementGroups: [
      {
        id: 'fire-part',
        title: 'What Part XXI covers',
        items: [
          { text: 'Fire resistance of building materials and elements, including materials presumed to be non-combustible.' },
          { text: 'Means of escape: at least one unobstructed escape route, and two where the travel distance to the nearest escape door is more than 30 metres.' },
          { text: 'Approved fire installations, such as alarms, sprinklers, hydrants and portable extinguishers, depending on the building.' },
          { text: 'Smoke control and access for firefighting in multi-storey buildings.' },
          { text: 'Fire and evacuation instructions displayed in the building.' },
          { text: 'Maintenance of fire safety installations once the building is in use.' },
        ],
      },
      {
        id: 'local',
        title: 'County requirements',
        items: [
          { text: 'Counties have their own fire safety by-laws. In Nairobi, for example, it is an offence to use premises without a fire prevention clearance certificate from the Chief Fire Officer.' },
        ],
      },
    ],
    sources: [
      { label: 'National Building Code, 2024 (LN 47 of 2024), Kenya Law', url: KL.buildingCode },
      { label: 'National Construction Authority: Building Code', url: 'https://www.nca.go.ke/building-code' },
      { label: 'Nairobi City County laws', url: 'https://nairobi.go.ke/county-laws' },
    ],
    related: ['legal-notice-59-of-2007-fire-risk-reduction-rules', 'nfpa-10-portable-fire-extinguishers', 'environmental-impact-assessment-kenya'],
    service: {
      heading: 'Need a fire safety check on your building?',
      text: 'Mvono Consultants carries out fire safety audits and fire risk assessments for occupied buildings and advises on fire safety for new projects and alterations.',
    },
    faqs: [
      { q: 'When did the National Building Code 2024 come into force?', a: 'It was published in early 2024 as Legal Notice 47 of 2024 and came into operation one year after publication, on 1 March 2025.' },
      { q: 'Does the Building Code apply to existing buildings?', a: 'Mainly to new buildings, and to existing buildings when they are altered, extended or change use. Occupied workplaces must also meet the Fire Risk Reduction Rules under the OSH Act.' },
      { q: 'How many fire escape routes does a building need?', a: 'At least one unobstructed escape route, and two where the travel distance to the nearest escape door is more than 30 metres. Larger and taller buildings have further requirements.' },
    ],
    lastReviewed: REVIEWED,
  },

  // =========================================================== STANDARDS
  {
    slug: 'iso-45001-occupational-health-and-safety',
    category: 'standards',
    legislation: false,
    shortTitle: 'ISO 45001',
    citation: 'ISO 45001:2018 (Amd 1:2024)',
    officialTitle: 'ISO 45001:2018 Occupational health and safety management systems',
    title: 'ISO 45001 in Kenya: Occupational Health and Safety Management Systems',
    seoTitle: 'ISO 45001 Kenya: OH&S Management System Guide & 2027 Revision | Mvono Consultants',
    metaDescription:
      'ISO 45001 for Kenyan organisations: what it requires, how it fits with the OSH Act 2007, certification via KENAS-accredited bodies, and the 2027 revision.',
    keywords: [
      'ISO 45001 Kenya',
      'ISO 45001 certification Kenya',
      'OHS management system',
      'ISO 45001 2018',
      'ISO 45001 revision 2027',
      'OHSAS 18001 replacement',
    ],
    intro:
      'ISO 45001 is the international standard for managing health and safety at work. It is voluntary, but in Kenya it is often asked for by clients and in tenders, and it is a strong framework for meeting the OSH Act.',
    atAGlance: [
      { label: 'Current edition', value: 'ISO 45001:2018, with Amendment 1:2024' },
      { label: 'Next edition', value: 'Under revision; ISO expects it in the first half of 2027' },
      { label: 'Replaced', value: 'OHSAS 18001' },
      { label: 'Certification', value: 'By independent certification bodies, accredited in Kenya by KENAS' },
    ],
    notice: {
      title: 'A revised ISO 45001 is on the way',
      text: 'A draft international standard (ISO/DIS 45001) was circulated in 2026, and ISO expects the new edition in the first half of 2027. It keeps the same structure, with more emphasis on psychosocial risk. Certified organisations will have a transition period once it is published.',
    },
    appliesTo: [
      'Any organisation, of any size or sector, can use ISO 45001. It does not replace Kenyan law: the OSH Act, 2007 and its rules remain the legal minimum. ISO 45001 gives you a system to identify those legal requirements, meet them and keep improving.',
      'ISO 45001 replaced the British standard OHSAS 18001. OHSAS 18001 certificates stopped being valid in 2021, at the end of the migration period.',
    ],
    requirementGroups: [
      {
        id: 'structure',
        title: 'What the standard covers',
        intro: 'ISO 45001 follows the same structure as other ISO management system standards, so it combines easily with ISO 14001 and ISO 50001.',
        table: {
          head: ['Clause', 'Topic'],
          rows: [
            ['4', 'Context of the organisation, including whether climate change is a relevant issue (added in 2024)'],
            ['5', 'Leadership and worker participation'],
            ['6', 'Planning: hazards, risks, opportunities and legal requirements'],
            ['7', 'Support: resources, competence, awareness, communication, documents'],
            ['8', 'Operation: controls, management of change, contractors, emergencies'],
            ['9', 'Performance evaluation: monitoring, internal audit, management review'],
            ['10', 'Improvement: incidents, corrective action, continual improvement'],
          ],
        },
      },
      {
        id: 'kenya',
        title: 'How it fits with Kenyan law',
        items: [
          { text: 'Your OSH Act duties, such as workplace registration, the annual safety and health audit, the safety committee and statutory inspections, become legal requirements your system must track and meet.' },
          { text: 'A written safety and health policy is required by law (OSH Act s.7) and is also central to ISO 45001.' },
          { text: 'Risk assessment, incident investigation and worker consultation are required by both.' },
        ],
      },
      {
        id: 'certification',
        title: 'Certification',
        items: [
          { text: 'ISO does not certify organisations. Independent certification bodies do.' },
          { text: 'In Kenya, the Kenya Accreditation Service (KENAS) accredits certification bodies for occupational health and safety management systems. Check that your certification body is accredited.' },
        ],
      },
    ],
    sourcesTitle: 'Sources',
    sources: [
      { label: 'ISO: ISO 45001:2018', url: 'https://www.iso.org/standard/63787.html' },
      { label: 'ISO: revision of ISO 45001', url: 'https://www.iso.org/standard/45001/rev' },
      { label: 'KENAS: certification body accreditation', url: 'https://kenas.go.ke/accreditation/schemes/certification' },
      { label: 'Occupational Safety and Health Act, 2007, Kenya Law', url: KL.oshAct },
    ],
    related: ['occupational-safety-and-health-act-2007', 'iso-14001-environmental-management-systems', 'ilo-osh-conventions-kenya'],
    service: {
      heading: 'Working towards ISO 45001?',
      text: 'Mvono Consultants helps organisations build health and safety management systems, run gap assessments and internal audits, and meet the OSH Act along the way.',
    },
    faqs: [
      { q: 'Is ISO 45001 mandatory in Kenya?', a: 'No. It is a voluntary international standard. The legal requirements come from the OSH Act, 2007 and its rules, but ISO 45001 is a recognised way to manage and meet them, and many clients ask for it.' },
      { q: 'Is a new version of ISO 45001 coming?', a: 'Yes. ISO is revising the standard and expects to publish the new edition in the first half of 2027. Certified organisations will have a transition period.' },
      { q: 'What replaced OHSAS 18001?', a: 'ISO 45001. OHSAS 18001 certificates stopped being valid in 2021 when the migration period ended.' },
      { q: 'Who certifies ISO 45001 in Kenya?', a: 'Independent certification bodies. KENAS accredits certification bodies for occupational health and safety management systems in Kenya.' },
    ],
    disclaimer: 'This guide gives an overview of the standard for Kenyan organisations. It is not a substitute for the standard itself, which is available from ISO and KEBS.',
    lastReviewed: REVIEWED,
  },

  {
    slug: 'iso-14001-environmental-management-systems',
    category: 'standards',
    legislation: false,
    shortTitle: 'ISO 14001',
    citation: 'ISO 14001:2026',
    officialTitle: 'ISO 14001:2026 Environmental management systems',
    title: 'ISO 14001:2026 in Kenya: Environmental Management Systems and the New Edition',
    seoTitle: 'ISO 14001:2026 Kenya: What Changed & Transition Deadline | Mvono Consultants',
    metaDescription:
      'ISO 14001:2026 explained for Kenyan organisations: what changed from the 2015 edition, the transition to 2029, and how it fits with NEMA environmental audits.',
    keywords: [
      'ISO 14001 Kenya',
      'ISO 14001 2026',
      'ISO 14001 transition',
      'environmental management system Kenya',
      'ISO 14001 certification Kenya',
    ],
    intro:
      'A new edition of ISO 14001, the environmental management standard, was published in April 2026. If you are certified to the 2015 edition you have about three years to move across.',
    atAGlance: [
      { label: 'Current edition', value: 'ISO 14001:2026 (published April 2026)' },
      { label: 'Previous edition', value: 'ISO 14001:2015, now withdrawn' },
      { label: 'Transition', value: 'About three years, ending around April 2029' },
      { label: 'Certification', value: 'By independent certification bodies, accredited in Kenya by KENAS' },
    ],
    appliesTo: [
      'Any organisation can use ISO 14001 to manage its environmental responsibilities. It is voluntary and does not replace Kenyan law: EMCA, NEMA licences and the annual environmental audit still apply. ISO 14001 gives you a system to meet them and to improve.',
      'Organisations certified to ISO 14001:2015 keep their certificates during the transition period, but must move to the 2026 edition before it ends. Confirm the exact deadline with your certification body.',
    ],
    requirementGroups: [
      {
        id: 'changes',
        title: 'What changed in 2026',
        items: [
          { text: 'A broader look at environmental conditions when understanding the organisation’s context, such as climate change, biodiversity, pollution and resource availability.' },
          { text: 'Clearer requirements on risks and opportunities.' },
          { text: 'A new requirement to plan changes to the environmental management system.' },
          { text: 'Stronger emphasis on life-cycle thinking.' },
          { text: 'The 2024 climate change amendment is now part of the main text.' },
        ],
      },
      {
        id: 'kenya',
        title: 'How it fits with Kenyan law',
        items: [
          { text: 'NEMA licences, EIA conditions and annual environmental audit reports become compliance obligations your system tracks.' },
          { text: 'A well-run ISO 14001 system makes NEMA self-audits easier, because the records already exist.' },
        ],
      },
    ],
    sourcesTitle: 'Sources',
    sources: [
      { label: 'ISO: ISO 14001:2026', url: 'https://www.iso.org/standard/14001' },
      { label: 'ISO: ISO 14001:2026 published', url: 'https://www.iso.org/news/2026/04/iso-14001-2026-published' },
      { label: 'KENAS: certification body accreditation', url: 'https://kenas.go.ke/accreditation/schemes/certification' },
    ],
    related: ['environmental-audit-kenya', 'environmental-impact-assessment-kenya', 'iso-45001-occupational-health-and-safety'],
    service: {
      heading: 'Moving to ISO 14001:2026?',
      text: 'Mvono Consultants helps organisations with environmental management systems, gap assessments against the new edition, and NEMA environmental audits.',
    },
    faqs: [
      { q: 'When was ISO 14001:2026 published?', a: 'In April 2026. It replaced ISO 14001:2015, which ISO now lists as withdrawn.' },
      { q: 'When must certified organisations move to ISO 14001:2026?', a: 'There is a transition period of about three years, ending around April 2029. Confirm the exact date with your certification body.' },
      { q: 'Does ISO 14001 replace the NEMA environmental audit?', a: 'No. ISO 14001 is voluntary. The annual environmental audit under EMCA is a legal requirement either way.' },
    ],
    disclaimer: 'This guide gives an overview of the standard for Kenyan organisations. It is not a substitute for the standard itself, which is available from ISO and KEBS.',
    lastReviewed: REVIEWED,
  },

  {
    slug: 'iso-50001-energy-management-systems',
    category: 'standards',
    legislation: false,
    shortTitle: 'ISO 50001',
    citation: 'ISO 50001:2018 (Amd 1:2024)',
    officialTitle: 'ISO 50001:2018 Energy management systems',
    title: 'ISO 50001 in Kenya: Energy Management Systems',
    seoTitle: 'ISO 50001 Kenya: Energy Management System Guide | Mvono Consultants',
    metaDescription:
      'ISO 50001 for Kenyan organisations: energy reviews, EnPIs and baselines, and how it helps meet the Energy Management Regulations, 2025.',
    keywords: ['ISO 50001 Kenya', 'energy management system', 'ISO 50001 certification', 'EnPI energy baseline', 'energy management Kenya'],
    intro:
      'ISO 50001 is the international standard for managing energy. For Kenyan facilities that must meet EPRA’s Energy Management Regulations, it is a ready-made structure for doing so.',
    atAGlance: [
      { label: 'Current edition', value: 'ISO 50001:2018, with Amendment 1:2024' },
      { label: 'Previous edition', value: 'ISO 50001:2011, withdrawn' },
      { label: 'Structure', value: 'Same as ISO 45001 and ISO 14001' },
      { label: 'Kenyan law', value: 'Energy (Energy Management) Regulations, 2025' },
    ],
    appliesTo: [
      'Any organisation that uses energy can apply ISO 50001. It is voluntary. In Kenya, facilities using more than 180,000 kWh a year must in any case meet the Energy (Energy Management) Regulations, 2025: an energy manager, an energy policy, audits every four years and an investment plan.',
    ],
    requirementGroups: [
      {
        id: 'elements',
        title: 'Key elements of the standard',
        items: [
          { text: 'An energy policy and objectives, owned by top management.' },
          { text: 'An energy review that identifies the significant energy uses (SEUs): the equipment and processes that use the most energy or offer the most potential to save.' },
          { text: 'Energy performance indicators (EnPIs) and an energy baseline (EnB) to measure improvement.' },
          { text: 'A plan for collecting energy data, and for acting on it.' },
          { text: 'Internal audit, management review and continual improvement of energy performance.' },
        ],
      },
      {
        id: 'kenya',
        title: 'How it fits with the Energy Management Regulations',
        table: {
          head: ['Energy Management Regulations, 2025', 'ISO 50001 equivalent'],
          rows: [
            ['Energy management policy', 'Energy policy'],
            ['Energy manager and committee', 'Energy management team, top management responsibilities'],
            ['Energy audit every four years', 'Energy review (updated regularly)'],
            ['Energy investment plan', 'Action plans to improve energy performance'],
            ['Annual implementation report', 'Monitoring, measurement and management review'],
          ],
        },
      },
    ],
    sourcesTitle: 'Sources',
    sources: [
      { label: 'ISO: ISO 50001:2018', url: 'https://www.iso.org/standard/69426.html' },
      { label: 'Energy (Energy Management) Regulations, 2025, Kenya Law', url: KL.energyRegs2025 },
    ],
    related: ['energy-management-regulations-2025', 'iso-14001-environmental-management-systems'],
    service: {
      heading: 'Want to cut your energy bill?',
      text: 'Mvono Consultants carries out energy audits and helps organisations set up energy management that meets EPRA’s regulations and ISO 50001.',
    },
    faqs: [
      { q: 'Is ISO 50001 mandatory in Kenya?', a: 'No. But facilities using more than 180,000 kWh a year must meet the Energy (Energy Management) Regulations, 2025, and ISO 50001 is a practical framework for doing that.' },
      { q: 'What is an EnPI?', a: 'An energy performance indicator: a measure such as kWh per tonne of product, used to track energy performance against a baseline.' },
    ],
    disclaimer: 'This guide gives an overview of the standard for Kenyan organisations. It is not a substitute for the standard itself, which is available from ISO and KEBS.',
    lastReviewed: REVIEWED,
  },

  {
    slug: 'nfpa-10-portable-fire-extinguishers',
    category: 'standards',
    legislation: false,
    jurisdiction: 'US',
    shortTitle: 'NFPA 10: fire extinguishers',
    citation: 'NFPA 10 (2026 edition)',
    officialTitle: 'NFPA 10: Standard for Portable Fire Extinguishers',
    title: 'NFPA 10 Fire Extinguisher Inspection and Maintenance: A Guide for Kenyan Workplaces',
    seoTitle: 'NFPA 10 Fire Extinguisher Inspection & Maintenance Guide | Mvono Consultants',
    metaDescription:
      'NFPA 10 fire extinguisher rules in plain language: monthly inspections, annual maintenance, hydrostatic tests and mounting heights, compared with Kenyan rules.',
    keywords: [
      'NFPA 10',
      'fire extinguisher inspection checklist',
      'fire extinguisher maintenance Kenya',
      'fire extinguisher mounting height',
      'hydrostatic testing fire extinguisher',
    ],
    intro:
      'NFPA 10 is the most widely used international benchmark for portable fire extinguishers. It is not Kenyan law, but its inspection and maintenance routine is good practice, and many multinational clients and insurers expect it.',
    atAGlance: [
      { label: 'Published by', value: 'National Fire Protection Association (USA)' },
      { label: 'Current edition', value: '2026' },
      { label: 'Monthly inspection', value: 'At intervals of not more than 31 days' },
      { label: 'Maintenance', value: 'At least once a year' },
    ],
    notice: {
      title: 'Kenyan law comes first',
      text: 'In Kenya, fire extinguishers in workplaces are governed by the Fire Risk Reduction Rules (Legal Notice 59 of 2007), which include mounting extinguishers at least 60 cm above the floor and testing cylinders every five years. NFPA 10 is a useful benchmark alongside them, not a substitute.',
    },
    appliesTo: [
      'NFPA 10 is a US standard that many organisations worldwide follow as good practice. Kenya’s binding rules are the Fire Risk Reduction Rules under the OSH Act, and Kenya has adopted the ISO technical specifications on extinguisher selection, installation, inspection and maintenance (KS ISO/TS 11602).',
    ],
    requirementGroups: [
      {
        id: 'itm',
        title: 'Inspection, maintenance and testing',
        table: {
          head: ['Task', 'How often', 'Who'],
          rows: [
            ['Visual inspection: in place, accessible, pressure in range, seal intact, no damage', 'At least every 31 days', 'Trained staff'],
            ['Maintenance', 'At least once a year', 'A trained, certified technician'],
            ['Internal examination of stored-pressure dry chemical extinguishers', 'Every 6 years', 'A trained, certified technician'],
            ['Hydrostatic test: water, CO₂ and similar', 'Every 5 years', 'A testing facility'],
            ['Hydrostatic test: stored-pressure dry chemical (mild steel, brass or aluminium shells)', 'Every 12 years', 'A testing facility'],
          ],
          note: 'Keep records of at least the last 12 monthly inspections.',
        },
      },
      {
        id: 'mounting',
        title: 'Mounting heights',
        items: [
          { text: 'Extinguishers weighing up to 18 kg (40 lb): the top no more than 1.53 m (5 ft) above the floor.' },
          { text: 'Heavier extinguishers: the top no more than 1.07 m (3.5 ft) above the floor.' },
          { text: 'At least 10 cm (4 in) between the floor and the bottom of the extinguisher.' },
          { text: 'Kenya’s Fire Risk Reduction Rules set their own requirement: mount extinguishers at least 60 cm above the floor.' },
        ],
      },
    ],
    sourcesTitle: 'Sources',
    sources: [
      { label: 'NFPA 10: Standard for Portable Fire Extinguishers', url: 'https://www.nfpa.org/codes-and-standards/nfpa-10-standard-development/10' },
      { label: 'NFPA: guide to fire extinguisher inspection, testing and maintenance', url: 'https://www.nfpa.org/news-blogs-and-articles/blogs/2020/10/30/guide-to-fire-extinguisher-itm' },
    ],
    related: ['legal-notice-59-of-2007-fire-risk-reduction-rules', 'national-building-code-2024-fire-safety'],
    service: {
      heading: 'Are your extinguishers audit-ready?',
      text: 'Mvono Consultants checks fire equipment as part of fire safety audits and trains staff to inspect and use extinguishers correctly.',
    },
    faqs: [
      { q: 'How often should fire extinguishers be inspected?', a: 'NFPA 10 requires a visual inspection at least every 31 days and maintenance by a certified technician at least once a year.' },
      { q: 'Is NFPA 10 law in Kenya?', a: 'No. Kenya’s binding rules are the Fire Risk Reduction Rules, 2007 under the OSH Act. NFPA 10 is an international benchmark that many organisations follow as good practice.' },
      { q: 'How high should a fire extinguisher be mounted?', a: 'Under NFPA 10, the top of an extinguisher up to 18 kg should be no more than 1.53 m above the floor, with at least 10 cm clearance below. Kenya’s Fire Risk Reduction Rules require extinguishers to be at least 60 cm above the floor.' },
    ],
    disclaimer: 'This guide summarises the standard for Kenyan workplaces. It is not a substitute for the standard itself, which is available from NFPA.',
    lastReviewed: REVIEWED,
  },

  {
    slug: 'ilo-osh-conventions-kenya',
    category: 'standards',
    legislation: false,
    jurisdiction: 'INT',
    shortTitle: 'ILO safety conventions',
    citation: 'ILO C155 and C187',
    officialTitle: 'ILO Occupational Safety and Health Conventions',
    title: 'ILO Safety and Health Conventions and Kenya: C155, C187 and the Fundamental Right to a Safe Workplace',
    seoTitle: 'ILO OSH Conventions C155 & C187: What They Mean for Kenya | Mvono Consultants',
    metaDescription:
      'Since 2022 a safe and healthy working environment is a fundamental ILO right. What ILO Conventions 155 and 187 say, and where Kenya stands on ratification.',
    keywords: [
      'ILO C155',
      'ILO C187',
      'ILO conventions Kenya',
      'safe and healthy working environment fundamental right',
      'ILO occupational safety and health convention',
    ],
    intro:
      'In 2022 the International Labour Organization made a safe and healthy working environment a fundamental right at work, alongside freedom from forced labour and child labour. Here is what that means for Kenya.',
    atAGlance: [
      { label: 'Fundamental since', value: 'June 2022 (110th International Labour Conference)' },
      { label: 'Key conventions', value: 'C155 (1981) and C187 (2006)' },
      { label: 'Applies to', value: 'All ILO member states, ratified or not' },
      { label: 'Kenyan law', value: 'Occupational Safety and Health Act, 2007' },
    ],
    appliesTo: [
      'All ILO member states, Kenya included, are expected to respect and promote fundamental principles and rights at work, whether or not they have ratified the related conventions.',
      'According to the ILO’s NORMLEX database, Kenya has not yet ratified C155 or C187, although both were identified as priorities in Kenya’s national OSH profile. Many of their principles are already reflected in the OSH Act, 2007.',
    ],
    requirementGroups: [
      {
        id: 'conventions',
        title: 'The conventions',
        table: {
          head: ['Convention', 'What it covers'],
          rows: [
            ['C155: Occupational Safety and Health Convention, 1981', 'A national OSH policy, and duties on employers to keep workplaces, machinery and substances safe, provide protective equipment and deal with emergencies.'],
            ['C187: Promotional Framework for OSH Convention, 2006', 'A national OSH system and programme, and a preventative safety and health culture, continually improved.'],
            ['C161: Occupational Health Services Convention, 1985', 'Occupational health services for workers.'],
            ['C174: Prevention of Major Industrial Accidents Convention, 1993', 'Major hazard installations.'],
            ['C184: Safety and Health in Agriculture Convention, 2001', 'Safety and health in agriculture.'],
          ],
        },
      },
      {
        id: 'employers',
        title: 'What it means for Kenyan employers',
        items: [
          { text: 'Your legal duties come from Kenyan law, chiefly the OSH Act, 2007 and its rules.' },
          { text: 'International clients, lenders and certification schemes increasingly expect suppliers to respect the ILO fundamental principles, now including a safe and healthy workplace.' },
          { text: 'ISO 45001 is built to be consistent with the ILO’s approach, which makes it a common way to show this.' },
        ],
      },
    ],
    sourcesTitle: 'Sources',
    sources: [
      { label: 'ILO: a safe and healthy working environment is a fundamental principle and right at work', url: 'https://www.ilo.org/topics-and-sectors/safety-and-health-work/safe-and-healthy-working-environment-fundamental-principle-and-right-work' },
      { label: 'ILO NORMLEX: Kenya ratifications', url: 'https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB:11110:0::NO::P11110_COUNTRY_ID:103315' },
      { label: 'Occupational Safety and Health Act, 2007, Kenya Law', url: KL.oshAct },
    ],
    related: ['occupational-safety-and-health-act-2007', 'iso-45001-occupational-health-and-safety'],
    service: {
      heading: 'Supplying international clients?',
      text: 'Mvono Consultants helps Kenyan organisations meet the safety expectations of international clients and lenders, from OSH Act compliance to ISO 45001.',
    },
    faqs: [
      { q: 'Has Kenya ratified ILO Convention 155?', a: 'According to the ILO’s NORMLEX database, not yet. Kenya’s national OSH profile identified C155 and C187 as priorities for ratification.' },
      { q: 'What does it mean that safety is a fundamental ILO right?', a: 'Since June 2022, all ILO member states are expected to respect and promote a safe and healthy working environment, whether or not they have ratified the related conventions, C155 and C187.' },
    ],
    disclaimer: 'This guide summarises international labour standards for Kenyan employers. It is not legal advice. Ratification status changes: check NORMLEX for the current position.',
    lastReviewed: REVIEWED,
  },
];
