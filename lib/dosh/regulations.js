// Content for the /dosh compliance guides.
//
// Each entry becomes a page at /dosh/<slug>. Keep statements to what the
// official text supports; give a rule/section reference only where it has
// been checked against the gazetted text. Update `lastReviewed` whenever a
// page is re-checked against the law.

export const SITE_URL = 'https://www.mvonoconsultants.com';

const KENYA_LAW_ACT = 'https://new.kenyalaw.org/akn/ke/act/2007/15/eng@2022-12-31';
const DOSHMIS_REGISTRATION = 'https://www.doshmis.go.ke/services/registration-and-renewal-of-workplaces';

export const regulations = [
  // ---------------------------------------------------------------- OSH Act
  {
    slug: 'occupational-safety-and-health-act-2007',
    shortTitle: 'OSH Act, 2007',
    citation: 'Act No. 15 of 2007 (Cap. 236A)',
    officialTitle: 'Occupational Safety and Health Act, 2007',
    title: 'Occupational Safety and Health Act, 2007: An Employer’s Guide',
    seoTitle: 'OSH Act 2007 Kenya (Cap 236A): Employer Duties Explained | Mvono Consultants',
    metaDescription:
      'Kenya’s OSH Act 2007 (Cap 236A) in plain language: workplace registration, annual safety audits, committees, plant inspection intervals and penalties.',
    keywords: [
      'OSH Act 2007 Kenya',
      'Occupational Safety and Health Act Cap 236A',
      'OSHA 2007 Kenya employer duties',
      'DOSH Kenya requirements',
      'DOSHS compliance',
    ],
    intro:
      'The OSH Act is the main workplace safety law in Kenya. Every regulation on this site, from fire safety to first aid, sits under it. Here is what it asks of employers and occupiers.',
    atAGlance: [
      { label: 'Commenced', value: '26 October 2007' },
      { label: 'Enforced by', value: 'Directorate of Occupational Safety and Health Services (DOSHS)' },
      { label: 'Applies to', value: 'Every workplace where a worker is present' },
      { label: 'Replaced', value: 'Factories and Other Places of Work Act (Cap. 514)' },
    ],
    appliesTo: [
      'The Act applies to all workplaces where any person is at work, whether temporarily or permanently. The duties fall mainly on the “occupier”: the person or organisation in control of the workplace. Employees and suppliers of machinery and chemicals also have duties.',
      'When the Act came into force it repealed the Factories and Other Places of Work Act, but rules made under the old Act stay in force so far as they are consistent with the new one (section 129). That is why several of the rules in our guides still carry their original Factories Act titles, such as the Fire Risk Reduction Rules, 2007.',
    ],
    requirementGroups: [
      {
        id: 'duties',
        title: 'Key duties of the occupier',
        items: [
          { text: 'Register the workplace with DOSHS before occupying or using it, and renew the certificate every year.', ref: 's.44' },
          { text: 'Prepare a written safety and health policy statement, revise it as often as appropriate, and bring it to the attention of all employees.', ref: 's.7' },
          { text: 'Where 20 or more people are employed, or where the Director directs, establish a safety and health committee.', ref: 's.9' },
          { text: 'Have a thorough safety and health audit of the workplace carried out at least once in every twelve months by a safety and health advisor, send a copy of the report to the Director, and keep it available for inspection.', ref: 's.11' },
          { text: 'Report accidents. A fatal accident must be notified to the area occupational safety and health officer within 24 hours and in writing within 7 days. Other accidents, dangerous occurrences and occupational poisoning must be reported in writing within 7 days.', ref: 's.21' },
        ],
      },
      {
        id: 'statutory-inspection',
        title: 'Statutory examination of plant and lifting equipment',
        intro:
          'The Act requires certain equipment to be thoroughly examined by an approved person (a plant examiner approved in writing by the Director) at set intervals, and after any modification or extensive repair. Examination reports are entered in the general register.',
        table: {
          head: ['Equipment', 'Maximum interval between examinations', 'Section'],
          rows: [
            ['Hoists and lifts', '6 months', 's.63'],
            ['Chains, ropes and lifting tackle', '6 months', 's.64'],
            ['Cranes and other lifting machines', '12 months', 's.65'],
            ['Steam boilers', '12 months', 's.67'],
            ['Steam receivers', '24 months', 's.68'],
            ['Air receivers (cleaned and examined)', '24 months', 's.69'],
          ],
          note: 'New lifting machines must also be tested and examined, with the safe working load certified, before they are first used.',
        },
      },
    ],
    penalties: [
      { text: 'Where no specific penalty is set, a contravention of the Act or its rules carries a fine of up to KSh 300,000, imprisonment of up to three months, or both.', ref: 's.109' },
      { text: 'Where a contravention causes death or bodily injury, the court can add a fine of up to KSh 1,000,000, imprisonment of up to twelve months, or both.', ref: 's.111' },
      { text: 'The court can also order the occupier to remedy the contravention.', ref: 's.110' },
    ],
    sources: [
      { label: 'Occupational Safety and Health Act, 2007 — Kenya Law', url: KENYA_LAW_ACT },
      { label: 'DOSHS online services (DOSHMIS)', url: 'https://www.doshmis.go.ke/' },
    ],
    related: [
      'legal-notice-51-of-2022-registration-of-workplace-premises',
      'legal-notice-59-of-2007-fire-risk-reduction-rules',
      'legal-notice-31-of-2004-safety-and-health-committees-rules',
      'legal-notice-50-of-2022-osh-fees-regulations',
    ],
    service: {
      heading: 'Is your workplace compliant with the OSH Act?',
      text: 'We carry out safety and health audits, risk assessments and statutory inspections for workplaces across Kenya, and help you put the policies and records DOSHS inspectors ask for in place.',
    },
    faqs: [
      {
        q: 'How often must a workplace safety and health audit be done in Kenya?',
        a: 'At least once in every twelve months, by a safety and health advisor, under section 11 of the Occupational Safety and Health Act, 2007. A copy of the report goes to the Director of Occupational Safety and Health Services.',
      },
      {
        q: 'How often must lifts, cranes, boilers and air receivers be inspected?',
        a: 'Hoists and lifts every 6 months, lifting tackle every 6 months, cranes every 12 months, steam boilers every 12 months, and steam and air receivers every 24 months, by an approved plant examiner (OSH Act sections 63 to 69).',
      },
      {
        q: 'How soon must a workplace accident be reported to DOSHS?',
        a: 'A fatal accident within 24 hours to the area occupational safety and health officer, followed by written notice within 7 days. Other accidents and dangerous occurrences in writing within 7 days (section 21).',
      },
      {
        q: 'When is a safety and health committee required?',
        a: 'Where 20 or more people are employed, or where the Director directs (section 9).',
      },
    ],
    lastReviewed: '2026-12-08',
  },

  // ---------------------------------------------------------------- LN 59/2007
  {
    slug: 'legal-notice-59-of-2007-fire-risk-reduction-rules',
    shortTitle: 'Fire Risk Reduction Rules',
    citation: 'Legal Notice No. 59 of 2007',
    officialTitle: 'Factories and Other Places of Work (Fire Risk Reduction) Rules, 2007',
    title: 'Legal Notice 59 of 2007: Fire Risk Reduction Rules Explained',
    seoTitle: 'Legal Notice 59 of 2007: Fire Risk Reduction Rules Kenya | Mvono Consultants',
    metaDescription:
      'LN 59 of 2007 explained: annual fire safety audits by an approved auditor, fire policy, firefighting teams, extinguishers, exits and flammables.',
    keywords: [
      'Legal Notice 59 of 2007',
      'LN 59 2007 Kenya',
      'Fire Risk Reduction Rules 2007',
      'fire safety audit Kenya',
      'annual fire safety audit DOSH',
      'approved fire safety auditor Kenya',
    ],
    intro:
      'Legal Notice 59 of 2007 sets the fire safety standards every Kenyan workplace must meet. It covers prevention, detection, firefighting and evacuation, and it is the reason your workplace needs a fire safety audit every year.',
    atAGlance: [
      { label: 'Gazetted', value: 'Kenya Gazette Supplement No. 46, 4 May 2007' },
      { label: 'Fire safety audit', value: 'At least once every 12 months' },
      { label: 'Who audits', value: 'A fire safety auditor approved by the Director of DOSHS' },
      { label: 'Audit report', value: 'Sent to the Director within 14 days of the audit' },
    ],
    appliesTo: [
      'The Rules apply to every workplace to which the occupational safety and health law applies: offices, factories, warehouses, hotels, hospitals, schools, shops and construction sites alike. The duties fall on the occupier.',
      'They were made under the Factories and Other Places of Work Act and remain in force under section 129 of the Occupational Safety and Health Act, 2007.',
    ],
    requirementGroups: [
      {
        id: 'audit',
        title: 'Annual fire safety audit',
        items: [
          { text: 'Have a fire safety audit of the workplace carried out at least once every twelve months.', ref: 'Rule 36' },
          { text: 'The audit must be done by a fire safety auditor approved in writing by the Director of Occupational Safety and Health Services. DOSHS publishes the list of approved auditors.' },
          { text: 'The auditor sends a copy of the audit report to the Director within 14 days of carrying out the audit.' },
        ],
      },
      {
        id: 'policy-and-team',
        title: 'Fire safety policy, firefighting team and training',
        items: [
          { text: 'Establish and implement a written fire safety policy that sets out how fire safety is organised and managed in the workplace.' },
          { text: 'Appoint a firefighting team: at least 2 people where there are up to 10 workers, at least 3 for 11 to 25 workers, and at least 5 where there are more than 25 workers.' },
          { text: 'Instruct all workers in fire safety, and train firefighting team members, including in fire drills and in investigating fire incidents.' },
          { text: 'Hold fire drills and keep a record of each drill.' },
        ],
      },
      {
        id: 'detection-and-equipment',
        title: 'Fire detection, alarms and firefighting equipment',
        items: [
          { text: 'Provide suitable means of alerting everyone in the workplace in case of fire, and make sure all workers know what they are.', ref: 'Rule 26' },
          { text: 'Provide and maintain fire detection appliances, connected to audible and visual warning devices, and have them inspected at least once every 12 months.', ref: 'Rule 28' },
          { text: 'Mount portable fire extinguishers at an easily accessible height of not less than 60 cm from the floor.' },
          { text: 'Have all firefighting appliances inspected and tested, and keep records of the inspections, including who carried them out.' },
          { text: 'Have extinguisher cylinders examined and tested at least once every five years.' },
        ],
      },
      {
        id: 'escape',
        title: 'Emergency exits and evacuation',
        items: [
          { text: 'Provide every work room with an emergency exit at least 90 cm wide, located as far as practicable from the ordinary exit.', ref: 'Rule 17' },
          { text: 'Mark emergency exits in green letters at least 15 cm high, and sign exit routes with the direction of exit.', ref: 'Rule 17' },
          { text: 'Keep exits, gangways and stairs free of obstruction, and display evacuation plans.' },
          { text: 'Identify a fire assembly point.', ref: 'Rule 24' },
        ],
      },
      {
        id: 'flammables',
        title: 'Storing flammable substances',
        items: [
          { text: 'Keep highly flammable substances in a fire-resisting store, in fixed storage tanks or closed vessels in a safe position, or in a safe place outside occupied buildings, placed so that a fire there would not block escape routes.' },
          { text: 'Small quantities (up to 50 litres) may be kept in closed vessels inside a suitably placed fire-resisting cupboard or bin.' },
          { text: 'Mark containers and stores “Highly Flammable”, fit stores with self-closing, outward-opening or sliding doors, and prohibit smoking and naked flames where flammables are kept.' },
        ],
      },
    ],
    penalties: [
      {
        text: 'An occupier or owner who contravenes the Rules commits an offence. DOSHS inspectors can also issue improvement and prohibition notices under the OSH Act, and an expired audit is one of the first things they check.',
      },
    ],
    forms: [
      {
        name: 'DOSH 16',
        purpose: 'Application for approval as a fire safety auditor (for auditors, not occupiers).',
        url: 'https://www.labour.go.ke/sites/default/files/2022-10/DOSH-16-Application-Form-Fire-Safety-Auditor.pdf',
      },
      {
        name: 'Approved fire safety auditors',
        purpose: 'The DOSHS list of auditors approved to carry out audits under the Rules.',
        url: 'https://labour.go.ke/sites/default/files/2024-09/APPROVED%20FSA%20JUNE%202024.pdf',
      },
    ],
    sources: [
      {
        label: 'Fire Risk Reduction Rules, 2007 (Kenya Gazette Supplement No. 46) — Kenya Law PDF',
        url: 'https://kenyalaw.org/kl/fileadmin/pdfdownloads/LegalNotices/2007/59-FactoriesandOtherPlacesofWork_FireRiskReduction_Rules_2007.pdf',
      },
      { label: 'Occupational Safety and Health Act, 2007, section 129 — Kenya Law', url: KENYA_LAW_ACT },
    ],
    related: [
      'occupational-safety-and-health-act-2007',
      'legal-notice-79-of-2024-first-aid-in-the-workplace-regulations',
      'legal-notice-50-of-2022-osh-fees-regulations',
    ],
    service: {
      heading: 'Is your annual fire safety audit due?',
      text: 'Mvono Consultants carries out fire safety audits, fire risk assessments and fire safety training for Kenyan workplaces, and submits the audit report to DOSHS for you.',
    },
    faqs: [
      {
        q: 'How often is a fire safety audit required in Kenya?',
        a: 'At least once every twelve months, under Rule 36 of the Factories and Other Places of Work (Fire Risk Reduction) Rules, 2007 (Legal Notice 59 of 2007).',
      },
      {
        q: 'Who can carry out a fire safety audit?',
        a: 'Only a fire safety auditor approved in writing by the Director of Occupational Safety and Health Services. DOSHS publishes the list of approved auditors.',
      },
      {
        q: 'What happens to the audit report?',
        a: 'The approved auditor sends a copy of the report to the Director of Occupational Safety and Health Services within 14 days of the audit. Keep your own copy for inspections.',
      },
      {
        q: 'How many people should be on a workplace firefighting team?',
        a: 'At least 2 people where there are up to 10 workers, at least 3 for 11 to 25 workers, and at least 5 where there are more than 25 workers.',
      },
      {
        q: 'At what height should fire extinguishers be mounted?',
        a: 'At an easily accessible height of not less than 60 cm from the floor.',
      },
    ],
    lastReviewed: '2026-12-08',
  },

  // ---------------------------------------------------------------- LN 50/2022
  {
    slug: 'legal-notice-50-of-2022-osh-fees-regulations',
    shortTitle: 'OSH Fees Regulations',
    citation: 'Legal Notice No. 50 of 2022',
    officialTitle: 'Occupational Safety and Health (Fees Charged for Occupational Safety and Health Services) Regulations, 2022',
    title: 'Legal Notice 50 of 2022: DOSH Fees Explained',
    seoTitle: 'Legal Notice 50 of 2022: DOSH Fees Kenya (OSH Fees Regulations) | Mvono Consultants',
    metaDescription:
      'DOSH fees under Legal Notice 50 of 2022: workplace registration, medical exams, auditor approvals and training, plus the status of the 2025 draft fees.',
    keywords: [
      'Legal Notice 50 of 2022',
      'LN 50 2022 Kenya',
      'DOSH fees Kenya',
      'DOSHS fee structure',
      'OSH fees regulations 2022',
      'workplace registration fee Kenya',
    ],
    intro:
      'Legal Notice 50 of 2022 sets what DOSHS charges for its services: registering workplaces, examining workers, approving auditors and examiners, training and surveys. Here are the key fees and what is changing.',
    atAGlance: [
      { label: 'Commenced', value: '29 March 2022' },
      { label: 'Made under', value: 'Occupational Safety and Health Act, 2007' },
      { label: 'Workplace registration', value: 'KSh 2,000 per workplace per year' },
      { label: 'Status', value: 'In force; a revised fee schedule was put to public consultation in 2025' },
    ],
    notice: {
      title: 'Fees are under review',
      text: 'In September 2025 the Ministry of Labour published draft revised fees regulations for public consultation. The draft would revoke Legal Notice 50 of 2022 and change several fees. As far as we can find, the new regulations have not yet been gazetted, so the 2022 fees below still apply. Always confirm the amount on DOSHMIS or eCitizen before paying.',
    },
    appliesTo: [
      'The regulations apply to anyone who uses a DOSHS service: occupiers registering workplaces, employers sending workers for medical examinations, and professionals applying to be approved as fire safety auditors, OSH advisers, plant examiners or designated health practitioners.',
    ],
    requirementGroups: [
      {
        id: 'key-fees',
        title: 'Key fees in the Schedule',
        table: {
          head: ['Service', 'Fee (KSh)'],
          rows: [
            ['Annual certificate of registration (new and existing workplaces)', '2,000 per workplace'],
            ['Application for approval as an approved person', '2,000 per category'],
            ['Annual approval fee, e.g. fire safety auditors', '15,000'],
            ['General medical examination of workers', '800 per worker'],
            ['Blood sugar test', '400 per worker'],
            ['Acetylcholinesterase test', '800 per worker'],
            ['Occupational safety and health training (class of 25)', '120,000 per class'],
            ['Occupational hygiene survey', '15,000 per workplace, plus 1,000 per sample'],
          ],
          note: 'Selected items from the Schedule to Legal Notice 50 of 2022. Examination fees for lifts, cranes, boilers and pressure vessels depend on type and capacity: see the full Schedule.',
        },
      },
      {
        id: 'registration-cost',
        title: 'Why registration can cost more than KSh 2,000',
        intro:
          'The regulations set KSh 2,000 for the annual registration certificate. DOSHS and Ministry of Labour guidance quote KSh 5,000 for registration or renewal, which includes a separate OSH levy of KSh 3,000. Check the total shown on the DOSHMIS portal when you apply.',
      },
    ],
    forms: [
      { name: 'DOSHMIS', purpose: 'Apply and pay for DOSHS services online.', url: 'https://www.doshmis.go.ke/' },
    ],
    sources: [
      {
        label: 'OSH (Fees Charged for OSH Services) Regulations, 2022 — Kenya Law',
        url: 'https://new.kenyalaw.org/akn/ke/act/ln/2022/50/eng@2022-03-29',
      },
      {
        label: 'DOSHS draft revised OSH fees regulations (September 2025)',
        url: 'https://www.doshmis.go.ke/public/user_guides/DOSHS%20User%20Guide%20(Final%20draft%20OSH%20fees%2022nd%20September%202025).pdf',
      },
    ],
    related: [
      'legal-notice-51-of-2022-registration-of-workplace-premises',
      'legal-notice-59-of-2007-fire-risk-reduction-rules',
      'legal-notice-24-of-2005-medical-examination-rules',
    ],
    service: {
      heading: 'Not sure what your workplace owes DOSHS?',
      text: 'We help occupiers plan and budget for registration, audits, statutory inspections and medical examinations, so nothing lapses.',
    },
    faqs: [
      {
        q: 'What is Legal Notice 50 of 2022?',
        a: 'It is the Occupational Safety and Health (Fees Charged for Occupational Safety and Health Services) Regulations, 2022, which set the fees DOSHS charges for its services. It commenced on 29 March 2022.',
      },
      {
        q: 'How much is the DOSH workplace registration fee?',
        a: 'Legal Notice 50 of 2022 sets KSh 2,000 per workplace for the annual registration certificate. DOSHS guidance quotes KSh 5,000 in total, which includes a KSh 3,000 OSH levy.',
      },
      {
        q: 'Have the DOSH fees changed?',
        a: 'Draft revised fees were published for public consultation in September 2025. As far as we can find they have not yet been gazetted, so the 2022 fees still apply. Confirm on DOSHMIS before paying.',
      },
    ],
    lastReviewed: '2026-12-08',
  },

  // ---------------------------------------------------------------- LN 51/2022
  {
    slug: 'legal-notice-51-of-2022-registration-of-workplace-premises',
    shortTitle: 'Registration of Workplaces',
    citation: 'Legal Notice No. 51 of 2022',
    officialTitle: 'Occupational Safety and Health (Registration of Workplace Premises) Regulations, 2022',
    title: 'Registering Your Workplace with DOSHS (Legal Notice 51 of 2022)',
    seoTitle: 'DOSH Workplace Registration Kenya: LN 51 of 2022 & Renewal Guide | Mvono Consultants',
    metaDescription:
      'How to register and renew a workplace with DOSHS: OSH Act section 44, LN 51 of 2022, forms DOSH 21A, 21B and 23, fees and penalties.',
    keywords: [
      'DOSH workplace registration Kenya',
      'Legal Notice 51 of 2022',
      'register workplace DOSHS',
      'DOSH 21A form',
      'DOSH 21B renewal',
      'workplace registration certificate Kenya',
    ],
    intro:
      'Before you occupy or use any premises as a workplace in Kenya, you must register it with DOSHS, and the certificate is renewed every year. Here is how it works.',
    atAGlance: [
      { label: 'Legal basis', value: 'OSH Act, section 44; Legal Notice 51 of 2022' },
      { label: 'Renewal', value: 'Every year' },
      { label: 'Apply through', value: 'DOSHMIS portal, paying via eCitizen' },
      { label: 'Penalty', value: 'Operating unregistered is an offence (fine, imprisonment or both)' },
    ],
    appliesTo: [
      'Section 44 of the OSH Act requires any person, before occupying or using premises as a workplace, to apply to the Director of Occupational Safety and Health Services to register them.',
      'Legal Notice 51 of 2022, which commenced on 29 March 2022, deals with which premises are covered by this requirement. Its Schedule lists premises that may not be exempted from registration, including premises producing gas for commercial sale, premises manufacturing pharmaceutical products, and building operations and works of engineering construction.',
    ],
    requirementGroups: [
      {
        id: 'how',
        title: 'How registration works',
        items: [
          { text: 'Apply on the DOSHMIS portal with the registration form (DOSH 21A), giving the particulars the Act requires.', ref: 'OSH Act s.44' },
          { text: 'The Director checks that the premises are suitable. Once satisfied, and on payment of the fee, the Director issues a certificate of registration. A refusal must be given in writing with reasons.', ref: 'OSH Act s.44' },
          { text: 'Renew the certificate every year with the renewal form (DOSH 21B) and the self-assessment form (DOSH 23), paying through eCitizen.' },
          { text: 'Your certificate number becomes the workplace’s identifier on DOSHMIS. DOSHMIS will not schedule audits for workplaces whose certificate has expired.' },
          { text: 'If registration is refused, you can appeal within 14 days.' },
        ],
      },
    ],
    penalties: [
      {
        text: 'Occupying or using premises as a workplace without a certificate of registration is an offence, punishable on conviction by a fine, imprisonment or both, with a further penalty for each day the offence continues.',
        ref: 'OSH Act s.44(5)',
      },
    ],
    forms: [
      { name: 'DOSH 21A', purpose: 'Workplace registration.', url: 'https://eprocedures.investkenya.go.ke/media/DOSH-21A-Revised-2018-Workplace-Registration-form.pdf' },
      { name: 'DOSH 21B', purpose: 'Annual renewal of registration.', url: 'https://www.labour.go.ke/sites/default/files/2022-10/DOSH-21B-Revised-2018-Workplace-Renewal-form.pdf' },
      { name: 'DOSH 23', purpose: 'Self-assessment, submitted with the renewal.' },
      { name: 'DOSHMIS registration service', purpose: 'Apply and renew online.', url: DOSHMIS_REGISTRATION },
    ],
    sources: [
      {
        label: 'OSH (Registration of Workplace Premises) Regulations, 2022 — Kenya Law',
        url: 'https://new.kenyalaw.org/akn/ke/act/ln/2022/51/eng@2022-03-29',
      },
      { label: 'Occupational Safety and Health Act, 2007, section 44 — Kenya Law', url: KENYA_LAW_ACT },
      { label: 'DOSHMIS: registration and renewal of workplaces', url: DOSHMIS_REGISTRATION },
    ],
    related: [
      'legal-notice-50-of-2022-osh-fees-regulations',
      'occupational-safety-and-health-act-2007',
      'legal-notice-59-of-2007-fire-risk-reduction-rules',
    ],
    service: {
      heading: 'Need help registering or renewing?',
      text: 'We prepare the self-assessment and the supporting documents, and make sure your audits and inspections are current before DOSHS visits.',
    },
    faqs: [
      {
        q: 'Do I need to register my workplace with DOSHS?',
        a: 'Yes. Section 44 of the Occupational Safety and Health Act, 2007 requires you to apply for registration before you occupy or use any premises as a workplace.',
      },
      {
        q: 'How often do I renew a DOSH workplace registration certificate?',
        a: 'Every year, using form DOSH 21B together with the DOSH 23 self-assessment form, through the DOSHMIS portal.',
      },
      {
        q: 'What is the penalty for operating an unregistered workplace?',
        a: 'It is an offence under section 44(5) of the OSH Act, punishable by a fine, imprisonment or both, plus a further penalty for each day the offence continues.',
      },
    ],
    lastReviewed: '2026-12-08',
  },

  // ---------------------------------------------------------------- LN 79/2024
  {
    slug: 'legal-notice-79-of-2024-first-aid-in-the-workplace-regulations',
    shortTitle: 'First Aid in the Workplace',
    citation: 'Legal Notice No. 79 of 2024',
    officialTitle: 'Occupational Safety and Health (First Aid in the Workplace) Regulations, 2024',
    title: 'Legal Notice 79 of 2024: First Aid in the Workplace Regulations',
    seoTitle: 'Legal Notice 79 of 2024: First Aid Regulations Kenya | Mvono Consultants',
    metaDescription:
      'LN 79 of 2024 explained: how many first aiders you need, first aid boxes and rooms, annual certificate renewal and the annual first aid audit.',
    keywords: [
      'Legal Notice 79 of 2024',
      'LN 79 2024 Kenya',
      'First Aid in the Workplace Regulations 2024',
      'first aid regulations Kenya',
      'number of first aiders Kenya',
      'first aider training Kenya',
    ],
    intro:
      'Since 15 May 2024, first aid at work in Kenya is governed by Legal Notice 79 of 2024. It sets how many trained first aiders you need, what goes in the first aid box, and how often first aiders retrain.',
    atAGlance: [
      { label: 'Commenced', value: '15 May 2024' },
      { label: 'Replaced', value: 'First Aid in the Workplace Regulations, 2023 (LN 53 of 2024)' },
      { label: 'First aider certificate', value: 'Valid for one year; renewed annually' },
      { label: 'First aid audit', value: 'At least once every 12 months' },
    ],
    appliesTo: [
      'The Regulations apply to workplaces in all sectors under the Occupational Safety and Health Act, 2007. The duties fall on the occupier.',
    ],
    requirementGroups: [
      {
        id: 'first-aiders',
        title: 'How many first aiders you need',
        intro: 'The occupier must appoint trained first aiders who are available at all times during working hours, in at least these numbers:',
        table: {
          head: ['Number of workers', 'Minimum trained first aiders'],
          rows: [
            ['Fewer than 10', '1'],
            ['10 to 20', '2'],
            ['21 to 50', '3'],
            ['51 to 100', '5'],
            ['More than 100', '5, plus 2 more for every additional 100 workers or part of 100'],
          ],
        },
      },
      {
        id: 'training',
        title: 'Training and certificates',
        items: [
          { text: 'First aid may only be given by a person trained by a first aid training institution approved by the Director, holding a valid certificate of competence.' },
          { text: 'The certificate of competence is valid for one year and must be renewed annually.' },
        ],
      },
      {
        id: 'boxes-and-rooms',
        title: 'First aid boxes and first aid rooms',
        items: [
          { text: 'Provide and maintain a readily accessible first aid box or cupboard. The minimum contents depend on the number of workers (the Second Schedule sets bands for 1–9, 10–50, 51–100 and 101–500 workers) and on your own risk assessment.' },
          { text: 'Do not keep medicine in the first aid box. Items must meet Kenyan standards, and boxes, cupboards and rooms must be clearly marked “FIRST AID”.' },
          { text: 'Workplaces with more than 500 workers must have a first aid room, equipped with running water, drinking water, a telephone, an examination couch, a record book and basic diagnostic equipment.' },
        ],
      },
      {
        id: 'audit',
        title: 'Annual first aid audit',
        items: [
          { text: 'Have a first aid audit of the workplace carried out at least once every twelve months by a first aid auditor approved by the Director.' },
          { text: 'The auditor reports to the occupier and to the Director within 14 days.' },
        ],
      },
    ],
    penalties: [
      { text: 'Breaches of the Regulations are punished under the general penalty in section 109 of the OSH Act: a fine of up to KSh 300,000, imprisonment of up to three months, or both.', ref: 'OSH Act s.109' },
    ],
    sources: [
      {
        label: 'OSH (First Aid in the Workplace) Regulations, 2024 — Kenya Law',
        url: 'https://new.kenyalaw.org/akn/ke/act/ln/2024/79/eng@2024-06-07',
      },
      {
        label: 'Kenya Gazette Supplement No. 104 (LN 79 of 2024) — PDF',
        url: 'https://kenyalaw.org/kl/fileadmin/pdfdownloads/LegalNotices/2024/LN79_2024.pdf',
      },
    ],
    related: [
      'legal-notice-59-of-2007-fire-risk-reduction-rules',
      'occupational-safety-and-health-act-2007',
      'legal-notice-24-of-2005-medical-examination-rules',
    ],
    service: {
      heading: 'Do you have enough certified first aiders?',
      text: 'Our first aider training covers the practical skills the Regulations expect, and we can help you work out how many first aiders and first aid boxes your workplace needs.',
    },
    faqs: [
      {
        q: 'How many first aiders does a workplace need in Kenya?',
        a: 'Under Legal Notice 79 of 2024: 1 for fewer than 10 workers, 2 for 10 to 20, 3 for 21 to 50, 5 for 51 to 100, and above 100 workers, 5 plus 2 more for every additional 100 workers or part of 100.',
      },
      {
        q: 'How long is a first aid certificate valid in Kenya?',
        a: 'One year. The certificate of competence must be renewed annually, through a first aid training institution approved by the Director of Occupational Safety and Health Services.',
      },
      {
        q: 'Is a first aid audit required?',
        a: 'Yes. Legal Notice 79 of 2024 requires a first aid audit at least once every twelve months by an approved first aid auditor.',
      },
      {
        q: 'When is a first aid room required?',
        a: 'In workplaces with more than 500 workers.',
      },
      {
        q: 'Can I keep painkillers in the first aid box?',
        a: 'No. The Regulations do not allow medicine in the first aid box.',
      },
    ],
    lastReviewed: '2026-12-08',
  },

  // ---------------------------------------------------------------- LN 25/2005
  {
    slug: 'legal-notice-25-of-2005-noise-prevention-and-control-rules',
    shortTitle: 'Noise Prevention and Control Rules',
    citation: 'Legal Notice No. 25 of 2005',
    officialTitle: 'Factories and Other Places of Work (Noise Prevention and Control) Rules, 2005',
    title: 'Legal Notice 25 of 2005: Noise Prevention and Control Rules',
    seoTitle: 'Legal Notice 25 of 2005: Workplace Noise Rules Kenya (90 dB(A)) | Mvono Consultants',
    metaDescription:
      'Kenya’s workplace noise rules (LN 25 of 2005): the 90 dB(A) limit, noise surveys, hearing conservation above 85 dB(A) and worker training.',
    keywords: [
      'Legal Notice 25 of 2005',
      'Noise Prevention and Control Rules 2005',
      'workplace noise limit Kenya',
      '90 dB(A) Kenya',
      'noise survey Kenya',
      'hearing conservation programme Kenya',
    ],
    intro:
      'If machinery, generators or processes make your workplace loud, Legal Notice 25 of 2005 applies. It caps how much noise workers may be exposed to and requires a programme to protect their hearing.',
    atAGlance: [
      { label: 'Gazetted', value: 'Kenya Gazette Supplement No. 22, 1 April 2005' },
      { label: 'Exposure limit', value: '90 dB(A) over 8 hours in any 24 hours' },
      { label: 'Hearing conservation programme', value: 'Required where noise exceeds 85 dB(A)' },
      { label: 'Status', value: 'In force; a revision was put to public consultation in late 2025' },
    ],
    notice: {
      title: 'Revision under way',
      text: 'DOSHS invited public comment on proposed new noise regulations in November–December 2025. As far as we can find, the replacement has not yet been gazetted, so the 2005 Rules still apply.',
    },
    appliesTo: [
      'The Rules apply to workplaces where workers may be exposed to noise. They replaced the earlier Noise Rules of 1996 and remain in force under section 129 of the Occupational Safety and Health Act, 2007.',
      'They sit alongside NEMA’s Noise and Excessive Vibration Pollution (Control) Regulations, 2009, which deal with noise affecting neighbours and the environment.',
    ],
    requirementGroups: [
      {
        id: 'requirements',
        title: 'What the Rules require',
        items: [
          { text: 'Do not expose any worker to a continuous equivalent noise level above 90 dB(A) over 8 hours in any 24-hour period.' },
          { text: 'Measure noise levels in the workplace (a noise survey) so you know where limits may be exceeded.' },
          { text: 'Where noise exceeds 85 dB(A), develop and implement a noise control and hearing conservation programme, covering noise measurement, engineering controls, hearing protection and hearing tests.' },
          { text: 'Establish noise hazard areas, and inform and train workers on the measured noise levels, the effects of noise and the correct use of hearing protection.' },
        ],
      },
    ],
    sources: [
      { label: 'Noise Prevention and Control Rules, 2005 — FAOLEX record and text', url: 'https://faolex.fao.org/docs/pdf/ken53174.pdf' },
      { label: 'Ministry of Labour: review of Legal Notice No. 25 of 2005', url: 'https://labour.go.ke/review-legal-notice-no-25-2005' },
    ],
    related: [
      'legal-notice-24-of-2005-medical-examination-rules',
      'legal-notice-60-of-2007-hazardous-substances-rules',
      'occupational-safety-and-health-act-2007',
    ],
    service: {
      heading: 'Need a workplace noise survey?',
      text: 'We measure workplace noise, map hazard areas and help you set up a hearing conservation programme that meets the Rules.',
    },
    faqs: [
      {
        q: 'What is the legal workplace noise limit in Kenya?',
        a: 'Workers may not be exposed to more than 90 dB(A) as a continuous equivalent over 8 hours in any 24-hour period, under the Noise Prevention and Control Rules, 2005 (Legal Notice 25 of 2005).',
      },
      {
        q: 'When is a hearing conservation programme required?',
        a: 'Where noise in the workplace exceeds 85 dB(A). The programme covers noise measurement, engineering controls, hearing protection and hearing tests.',
      },
    ],
    lastReviewed: '2026-12-08',
  },

  // ---------------------------------------------------------------- LN 24/2005
  {
    slug: 'legal-notice-24-of-2005-medical-examination-rules',
    shortTitle: 'Medical Examination Rules',
    citation: 'Legal Notice No. 24 of 2005',
    officialTitle: 'Factories and Other Places of Work (Medical Examination) Rules, 2005',
    title: 'Legal Notice 24 of 2005: Medical Examination of Workers',
    seoTitle: 'Legal Notice 24 of 2005: Medical Examination Rules Kenya | Mvono Consultants',
    metaDescription:
      'LN 24 of 2005 explained: which workers need pre-employment and periodic medicals, who examines them (DOSHS-approved DHPs) and who pays.',
    keywords: [
      'Legal Notice 24 of 2005',
      'Medical Examination Rules 2005 Kenya',
      'occupational medical examination Kenya',
      'pre-employment medical DOSH',
      'designated health practitioner Kenya',
    ],
    intro:
      'Workers exposed to hazards that can damage their health, such as noise, dust, chemicals or radiation, must be medically examined before and during employment. Legal Notice 24 of 2005 sets out how.',
    atAGlance: [
      { label: 'Gazetted', value: '2005' },
      { label: 'Examinations', value: 'Pre-employment and periodic' },
      { label: 'Carried out by', value: 'A Designated Health Practitioner approved by DOSHS' },
      { label: 'Paid for by', value: 'The employer' },
    ],
    appliesTo: [
      'The Rules apply to workplaces where employees work in occupations that expose them to hazards that may harm their health. The Rules specify those occupations and the type of examination for each.',
      'Separately, the OSH Act requires employers to pay for pre-employment, periodic and termination medical examinations of workers in such occupations.',
    ],
    requirementGroups: [
      {
        id: 'requirements',
        title: 'What employers must do',
        items: [
          { text: 'Arrange pre-employment and periodic medical examinations for workers in the occupations listed in the Rules, at the employer’s cost.' },
          { text: 'Use a Designated Health Practitioner (DHP) approved by DOSHS. DOSHS publishes the list of approved DHPs.' },
          { text: 'Follow the schedule in the Rules, which sets the type of examination and how often it is done for each occupation.' },
        ],
      },
    ],
    sources: [
      {
        label: 'DOSHS list of approved Designated Health Practitioners (under LN 24 of 2005)',
        url: 'https://labour.go.ke/sites/default/files/2024-09/APPROVED%20DHP%20JUNE%202024.pdf',
      },
      { label: 'Occupational Safety and Health Act, 2007 — Kenya Law', url: KENYA_LAW_ACT },
    ],
    related: [
      'legal-notice-25-of-2005-noise-prevention-and-control-rules',
      'legal-notice-60-of-2007-hazardous-substances-rules',
      'legal-notice-50-of-2022-osh-fees-regulations',
    ],
    service: {
      heading: 'Which of your workers need medicals?',
      text: 'Our occupational safety assessments identify exposed workers and hazards, so you know who needs examining and how often.',
    },
    faqs: [
      {
        q: 'Who must have an occupational medical examination in Kenya?',
        a: 'Workers in occupations that expose them to health hazards, as listed in the Medical Examination Rules, 2005 (Legal Notice 24 of 2005). They need pre-employment and periodic examinations.',
      },
      {
        q: 'Who pays for workers’ medical examinations?',
        a: 'The employer. The examinations are carried out by a Designated Health Practitioner approved by DOSHS.',
      },
    ],
    lastReviewed: '2026-12-08',
  },

  // ---------------------------------------------------------------- LN 60/2007
  {
    slug: 'legal-notice-60-of-2007-hazardous-substances-rules',
    shortTitle: 'Hazardous Substances Rules',
    citation: 'Legal Notice No. 60 of 2007',
    officialTitle: 'Factories and Other Places of Work (Hazardous Substances) Rules, 2007',
    title: 'Legal Notice 60 of 2007: Hazardous Substances Rules',
    seoTitle: 'Legal Notice 60 of 2007: Hazardous Substances Rules Kenya | Mvono Consultants',
    metaDescription:
      'LN 60 of 2007 explained: occupational exposure limits, air and biological monitoring, and safety data sheets for chemicals at work in Kenya.',
    keywords: [
      'Legal Notice 60 of 2007',
      'Hazardous Substances Rules 2007 Kenya',
      'occupational exposure limits Kenya',
      'workplace air monitoring Kenya',
      'MSDS requirement Kenya',
    ],
    intro:
      'If your workers handle chemicals, dusts or fumes, Legal Notice 60 of 2007 sets the exposure limits you must stay within and how you prove it.',
    atAGlance: [
      { label: 'Gazetted', value: '2007' },
      { label: 'Exposure limits', value: 'Schedule 1 (control limits and recommended limits)' },
      { label: 'Sample analysis', value: 'Government Chemist or a laboratory approved by the Director' },
      { label: 'Data sheets', value: 'Material safety data sheet kept for every chemical in use' },
    ],
    appliesTo: [
      'The Rules apply to workplaces where workers are likely to be exposed to hazardous substances. They remain in force under section 129 of the Occupational Safety and Health Act, 2007, and are cross-referenced by NEMA’s Air Quality Regulations, 2014.',
    ],
    requirementGroups: [
      {
        id: 'requirements',
        title: 'What the Rules require',
        items: [
          { text: 'Prevent workers’ exposure to hazardous substances through control measures, using personal protective equipment where control is not reasonably practicable.' },
          { text: 'Keep exposure within the occupational exposure limits in Schedule 1. Where no limit is listed, the supplier or manufacturer must provide a provisional one. Schedule 2 covers exposure to combinations of substances.' },
          { text: 'Carry out air monitoring and, where needed, biological monitoring, with samples analysed by the Government Chemist or a laboratory approved by the Director.' },
          { text: 'Keep a material safety data sheet (MSDS) available for every chemical in use. Manufacturers and suppliers must provide them.', ref: 'OSH Act s.84' },
        ],
      },
    ],
    sources: [
      { label: 'Occupational Safety and Health Act, 2007 — Kenya Law', url: KENYA_LAW_ACT },
      {
        label: 'EMCA (Air Quality) Regulations, 2014, which cross-reference LN 60 of 2007 — Kenya Law',
        url: 'https://new.kenyalaw.org/akn/ke/act/ln/2014/34/eng@2022-12-31',
      },
    ],
    related: [
      'legal-notice-24-of-2005-medical-examination-rules',
      'legal-notice-25-of-2005-noise-prevention-and-control-rules',
      'legal-notice-59-of-2007-fire-risk-reduction-rules',
    ],
    service: {
      heading: 'Do you know your workers’ exposure levels?',
      text: 'We assess chemical hazards, arrange workplace air monitoring and help you put controls, data sheets and training in place.',
    },
    faqs: [
      {
        q: 'Where are occupational exposure limits set in Kenya?',
        a: 'In Schedule 1 of the Factories and Other Places of Work (Hazardous Substances) Rules, 2007 (Legal Notice 60 of 2007).',
      },
    ],
    lastReviewed: '2026-12-08',
  },

  // ---------------------------------------------------------------- LN 31/2004
  {
    slug: 'legal-notice-31-of-2004-safety-and-health-committees-rules',
    shortTitle: 'Safety and Health Committees Rules',
    citation: 'Legal Notice No. 31 of 2004',
    officialTitle: 'Factories and Other Places of Work (Safety and Health Committees) Rules, 2004',
    title: 'Legal Notice 31 of 2004: Safety and Health Committees',
    seoTitle: 'Legal Notice 31 of 2004: Safety and Health Committee Rules Kenya | Mvono Consultants',
    metaDescription:
      'LN 31 of 2004 explained: when you need a safety and health committee (20+ workers), who sits on it, inspections and member training.',
    keywords: [
      'Legal Notice 31 of 2004',
      'Safety and Health Committees Rules 2004',
      'safety committee Kenya',
      'OSH committee requirements Kenya',
      'safety and health committee training Kenya',
    ],
    intro:
      'Workplaces with 20 or more workers must have a safety and health committee. Legal Notice 31 of 2004 sets out who sits on it, how often it meets and what it does.',
    atAGlance: [
      { label: 'Required where', value: '20 or more workers are regularly employed' },
      { label: 'Membership', value: 'Equal numbers of management and worker representatives' },
      { label: 'Inspections', value: 'Committee inspects the workplace at least every 3 months' },
      { label: 'Training', value: 'Every member completes a prescribed basic OSH course' },
    ],
    appliesTo: [
      'The Rules apply to workplaces that regularly employ 20 or more workers, casual workers included. The OSH Act (section 9) separately requires occupiers to establish safety and health committees.',
    ],
    requirementGroups: [
      {
        id: 'requirements',
        title: 'What the Rules require',
        items: [
          { text: 'Set up a committee with equal representation: management members appointed by the occupier and worker members elected by the workers. The size depends on the number of workers.' },
          { text: 'Hold meetings regularly, with written notice to members, and keep minutes. Post a summary of decisions and action plans where workers can see it.' },
          { text: 'Have the committee inspect the workplace at least once every three months.' },
          { text: 'Make sure every committee member completes the prescribed basic occupational safety and health training.', ref: 'Rule 12' },
        ],
      },
    ],
    sources: [
      { label: 'Occupational Safety and Health Act, 2007, section 9 — Kenya Law', url: KENYA_LAW_ACT },
      { label: 'Kenya National OSH Profile (Ministry of Labour / ILO)', url: 'https://labour.go.ke/sites/default/files/2022-10/KENYA-OSH-PROFILE-2012.pdf' },
    ],
    related: [
      'occupational-safety-and-health-act-2007',
      'legal-notice-59-of-2007-fire-risk-reduction-rules',
      'legal-notice-79-of-2024-first-aid-in-the-workplace-regulations',
    ],
    service: {
      heading: 'Setting up or training a safety committee?',
      text: 'We train safety and health committee members and help committees run effective workplace inspections.',
    },
    faqs: [
      {
        q: 'When does a workplace need a safety and health committee in Kenya?',
        a: 'When it regularly employs 20 or more workers, including casual workers, under the Safety and Health Committees Rules, 2004 (Legal Notice 31 of 2004).',
      },
      {
        q: 'How often must the safety committee inspect the workplace?',
        a: 'At least once every three months.',
      },
    ],
    lastReviewed: '2026-12-08',
  },
];

// Recurring obligations, for the hub page and the compliance calendar.
export const recurringObligations = [
  { task: 'Renew workplace registration certificate', frequency: 'Every year', basis: 'OSH Act s.44', slug: 'legal-notice-51-of-2022-registration-of-workplace-premises' },
  { task: 'Safety and health audit by a safety and health advisor', frequency: 'At least every 12 months', basis: 'OSH Act s.11', slug: 'occupational-safety-and-health-act-2007' },
  { task: 'Fire safety audit by an approved auditor', frequency: 'At least every 12 months', basis: 'LN 59 of 2007, Rule 36', slug: 'legal-notice-59-of-2007-fire-risk-reduction-rules' },
  { task: 'Inspect fire detection appliances', frequency: 'At least every 12 months', basis: 'LN 59 of 2007, Rule 28', slug: 'legal-notice-59-of-2007-fire-risk-reduction-rules' },
  { task: 'Examine and test extinguisher cylinders', frequency: 'At least every 5 years', basis: 'LN 59 of 2007', slug: 'legal-notice-59-of-2007-fire-risk-reduction-rules' },
  { task: 'First aid audit by an approved auditor', frequency: 'At least every 12 months', basis: 'LN 79 of 2024', slug: 'legal-notice-79-of-2024-first-aid-in-the-workplace-regulations' },
  { task: 'Examine hoists, lifts and lifting tackle', frequency: 'At least every 6 months', basis: 'OSH Act ss.63–64', slug: 'occupational-safety-and-health-act-2007' },
  { task: 'Examine cranes and steam boilers', frequency: 'At least every 12 months', basis: 'OSH Act ss.65, 67', slug: 'occupational-safety-and-health-act-2007' },
  { task: 'Examine steam and air receivers', frequency: 'At least every 24 months', basis: 'OSH Act ss.68–69', slug: 'occupational-safety-and-health-act-2007' },
  { task: 'Renew first aider certificates', frequency: 'Every year', basis: 'LN 79 of 2024', slug: 'legal-notice-79-of-2024-first-aid-in-the-workplace-regulations' },
  { task: 'Safety and health committee workplace inspection', frequency: 'At least every 3 months', basis: 'LN 31 of 2004', slug: 'legal-notice-31-of-2004-safety-and-health-committees-rules' },
  { task: 'Periodic medical examinations of exposed workers', frequency: 'As scheduled in the Rules', basis: 'LN 24 of 2005', slug: 'legal-notice-24-of-2005-medical-examination-rules' },
];

export function getRegulation(slug) {
  return regulations.find((r) => r.slug === slug);
}

export function formatReviewDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
