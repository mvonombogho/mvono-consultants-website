// Industry landing pages, served at /industries/<slug> by components/industries/IndustryPage.
// Keep legal statements consistent with the guides they link to (lib/dosh, lib/guides),
// and only show clients that already appear on the home page.

export const industries = [
  // ------------------------------------------------------------ Manufacturing
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    summary:
      'Safety and fire audits, statutory inspection of boilers, pressure vessels and lifting equipment, energy audits and NEMA compliance for factories.',
    title: 'Safety, Energy and Compliance for Kenyan Factories',
    seoTitle: 'Factory Safety, Energy & Compliance Consultants Kenya | Mvono Consultants',
    metaDescription:
      'Safety and fire safety audits, statutory inspection of boilers, pressure vessels and lifting equipment, energy audits and NEMA compliance for Kenyan factories.',
    keywords: [
      'factory safety audit Kenya',
      'manufacturing compliance Kenya',
      'statutory inspection boilers Kenya',
      'pressure vessel inspection Kenya',
      'industrial energy audit Kenya',
      'DOSH compliance manufacturing',
    ],
    intro:
      'Audits, statutory inspections and training that keep your plant running, your people safe and DOSHS, NEMA and EPRA satisfied. Trusted by manufacturers across Kenya since 2009.',
    serviceName: 'Safety, energy and compliance services for manufacturers',
    audience: 'Manufacturers and industrial plants',
    servicesTitle: 'What we do for manufacturers',
    servicesIntro:
      'Factories carry more compliance obligations than almost any other workplace: heavy machinery, pressure plant, chemicals, noise, fire loads and high energy use. We cover them under one roof.',
    services: [
      { name: 'Safety and health audits', text: 'The annual audit every workplace needs under the OSH Act, covering machinery guarding, hazardous substances, noise, manual handling, records and your safety management system.', guide: '/dosh/occupational-safety-and-health-act-2007' },
      { name: 'Fire safety audits and training', text: 'Annual fire safety audits under the Fire Risk Reduction Rules, fire risk assessments for production areas and stores, and training for your firefighting teams.', guide: '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules' },
      { name: 'Statutory inspection of plant', text: 'Examination of boilers, steam and air receivers, cranes, hoists and lifting tackle at the intervals the OSH Act sets, with non-destructive testing where needed.', guide: '/dosh/occupational-safety-and-health-act-2007' },
      { name: 'Energy audits', text: 'Energy audits for factories using more than 180,000 kWh a year, which must be audited at least every four years under the 2025 Energy Management Regulations.', guide: '/guides/energy-management-regulations-2025' },
      { name: 'Environmental compliance', text: 'Environmental impact assessments for new plants and expansions, and annual environmental audits for operating factories.', guide: '/guides/environmental-audit-kenya' },
      { name: 'First aid and safety training', text: 'First aider training and certification, and practical safety training for supervisors and workers.', guide: '/dosh/legal-notice-79-of-2024-first-aid-in-the-workplace-regulations' },
    ],
    calendarTitle: 'A factory’s compliance calendar',
    calendarIntro: 'The recurring obligations most Kenyan manufacturers have to track. Which apply to you depends on your plant, processes and energy use.',
    calendar: [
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
    ],
    clientsTitle: 'Manufacturers we work with',
    clients: [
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
    ],
    templatesTitle: 'Free templates for your plant',
    templates: ['risk-assessment-template', 'job-safety-analysis-template', 'incident-report-form'],
    faqs: [
      { q: 'Which inspections does a factory in Kenya need?', a: 'Most factories need an annual workplace registration renewal, an annual safety and health audit, an annual fire safety audit, and statutory examination of plant: hoists and lifting tackle every 6 months, cranes and steam boilers every 12 months, and steam and air receivers every 24 months.' },
      { q: 'Does my factory need an energy audit?', a: 'If it uses more than 180,000 kWh of electrical and thermal energy a year, yes. Under the Energy (Energy Management) Regulations, 2025 it must have an energy audit by a licensed auditor at least once every four years.' },
      { q: 'Who can examine boilers and pressure vessels?', a: 'A plant examiner approved in writing by the Director of Occupational Safety and Health Services. Examination reports are entered in the general register.' },
    ],
    cta: { heading: 'Is your factory’s compliance up to date?', text: 'Tell us about your plant and we will tell you which audits and inspections are due, and take care of them.' },
  },

  // ------------------------------------------------------------ Hotels
  {
    slug: 'hotels-and-hospitality',
    name: 'Hotels and Hospitality',
    summary:
      'Fire safety audits and evacuation planning for guest floors, kitchen and boiler safety, first aid training and energy audits for hotels.',
    title: 'Fire Safety, Health and Safety and Energy Compliance for Hotels in Kenya',
    seoTitle: 'Hotel Fire Safety & Compliance Consultants Kenya | Mvono Consultants',
    metaDescription:
      'Fire safety audits, lift and boiler inspections, first aid, safety and energy audits for hotels, lodges and resorts in Kenya. DOSH, NEMA and EPRA compliance.',
    keywords: [
      'hotel fire safety audit Kenya',
      'hotel safety compliance Kenya',
      'hospitality health and safety Kenya',
      'hotel lift inspection Kenya',
      'hotel energy audit Kenya',
      'DOSH compliance hotels',
    ],
    intro:
      'Guests sleep in your building, staff work with steam, gas and chemicals, and lifts run all day. We help hotels, lodges and resorts keep guests and staff safe and stay compliant with DOSHS, NEMA and EPRA.',
    serviceName: 'Safety, fire and energy compliance services for hotels',
    audience: 'Hotels, lodges, resorts and conference centres',
    servicesTitle: 'What we do for hotels',
    servicesIntro:
      'A hotel is a workplace and a home at the same time. Fire safety matters more than almost anywhere else, and kitchens, laundries, pools and plant rooms bring their own risks.',
    services: [
      { name: 'Fire safety audits and fire risk assessments', text: 'The annual fire safety audit every workplace needs under the Fire Risk Reduction Rules, with a close look at escape routes, detection and alarm, kitchens and guest floors.', guide: '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules' },
      { name: 'Fire safety and evacuation training', text: 'Training for your firefighting team and all staff, and evacuation drills that work with guests in the building, day and night.', guide: '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules' },
      { name: 'Statutory inspection of lifts, boilers and receivers', text: 'Examination of passenger and service lifts, laundry and kitchen steam boilers, and compressor air receivers at the intervals the OSH Act sets.', guide: '/dosh/occupational-safety-and-health-act-2007' },
      { name: 'Safety and health audits', text: 'The annual safety and health audit required under the OSH Act, covering kitchens, laundry, housekeeping, maintenance, pools and grounds.', guide: '/dosh/occupational-safety-and-health-act-2007' },
      { name: 'First aid training and audits', text: 'Certified first aiders for every shift, first aid boxes stocked to the 2024 regulations, and the annual first aid audit.', guide: '/dosh/legal-notice-79-of-2024-first-aid-in-the-workplace-regulations' },
      { name: 'Energy audits', text: 'Hotels run hot water, cooling, kitchens and laundries around the clock. Those above 180,000 kWh a year must be audited at least every four years.', guide: '/guides/energy-management-regulations-2025' },
    ],
    calendarTitle: 'A hotel’s compliance calendar',
    calendarIntro: 'The recurring obligations most Kenyan hotels have to track. Which apply to you depends on your size, plant and energy use.',
    calendar: [
      ['Renew workplace registration with DOSHS', 'Every year', '/dosh/legal-notice-51-of-2022-registration-of-workplace-premises'],
      ['Fire safety audit', 'At least every 12 months', '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules'],
      ['Inspect fire detection and alarm systems', 'At least every 12 months', '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules'],
      ['Safety and health audit', 'At least every 12 months', '/dosh/occupational-safety-and-health-act-2007'],
      ['First aid audit and first aider certificate renewal', 'Every year', '/dosh/legal-notice-79-of-2024-first-aid-in-the-workplace-regulations'],
      ['Examine passenger and service lifts', 'At least every 6 months', '/dosh/occupational-safety-and-health-act-2007'],
      ['Examine steam boilers (laundry, kitchen)', 'At least every 12 months', '/dosh/occupational-safety-and-health-act-2007'],
      ['Examine air receivers', 'At least every 24 months', '/dosh/occupational-safety-and-health-act-2007'],
      ['Safety and health committee inspection (20 or more workers)', 'At least every 3 months', '/dosh/legal-notice-31-of-2004-safety-and-health-committees-rules'],
      ['Environmental audit report to NEMA', 'Every year', '/guides/environmental-audit-kenya'],
      ['Energy audit (above 180,000 kWh a year)', 'At least every 4 years', '/guides/energy-management-regulations-2025'],
    ],
    clientsTitle: 'Hotels we work with',
    clients: [
      ['Mövenpick', '/logos/movenpick-logo.png'],
      ['Radisson Blu', '/logos/radisson-blu-logo.png'],
    ],
    templatesTitle: 'Free templates for your hotel',
    templates: ['risk-assessment-template', 'incident-report-form', 'toolbox-talk-topics-and-record'],
    faqs: [
      { q: 'Does a hotel need an annual fire safety audit in Kenya?', a: 'Yes. Hotels are workplaces, and the Fire Risk Reduction Rules (Legal Notice 59 of 2007) require a fire safety audit by an approved fire safety auditor at least once every 12 months, with the report sent to DOSHS.' },
      { q: 'How often must hotel lifts be inspected?', a: 'Under the OSH Act, hoists and lifts must be thoroughly examined by an approved plant examiner at least every six months.' },
      { q: 'Does a hotel need an energy audit?', a: 'If it uses more than 180,000 kWh of electrical and thermal energy a year, yes. Under the Energy (Energy Management) Regulations, 2025 it must be audited by a licensed energy auditor at least once every four years.' },
      { q: 'How many first aiders does a hotel need?', a: 'It depends on the number of workers. The First Aid in the Workplace Regulations, 2024 set the minimum, rising with headcount, and first aider certificates must be renewed every year. Plan for first aiders on every shift.' },
    ],
    cta: { heading: 'Is your hotel’s fire safety audit due?', text: 'Tell us about your property and we will tell you which audits and inspections are due, and take care of them with minimum disruption to guests.' },
  },
  // ------------------------------------------------------------ Hospitals
  {
    slug: 'hospitals-and-healthcare',
    name: 'Hospitals and Healthcare',
    summary:
      'Fire safety and patient evacuation, inspection of boilers, medical air receivers and lifts, hazardous substances and energy audits for hospitals.',
    title: 'Fire Safety, Health and Safety and Plant Compliance for Hospitals in Kenya',
    seoTitle: 'Hospital Fire Safety & Compliance Consultants Kenya | Mvono Consultants',
    metaDescription:
      'Fire safety audits, boiler, lift and air receiver inspections, safety and energy audits for hospitals and clinics in Kenya. DOSH, NEMA and EPRA compliance.',
    keywords: [
      'hospital fire safety audit Kenya',
      'hospital safety compliance Kenya',
      'healthcare health and safety Kenya',
      'hospital boiler inspection Kenya',
      'hospital energy audit Kenya',
      'DOSH compliance hospitals',
    ],
    intro:
      'Patients who cannot walk out on their own, steam plant, medical gases, chemicals and round-the-clock operation: hospitals carry some of the highest safety stakes of any workplace. We help hospitals and clinics manage them and stay compliant with DOSHS, NEMA and EPRA.',
    serviceName: 'Safety, fire and plant compliance services for hospitals',
    audience: 'Hospitals, clinics and healthcare facilities',
    servicesTitle: 'What we do for hospitals',
    servicesIntro:
      'A hospital is a workplace for its staff and a place of safety for its patients. Fire safety and reliable plant matter more here than almost anywhere else.',
    services: [
      { name: 'Fire safety audits and fire risk assessments', text: 'The annual fire safety audit every workplace needs under the Fire Risk Reduction Rules, with particular attention to wards, theatres, escape routes and how patients who cannot walk would be moved.', guide: '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules' },
      { name: 'Fire safety and evacuation training', text: 'Training for your firefighting team and clinical staff, and evacuation planning that works for every ward, day and night.', guide: '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules' },
      { name: 'Statutory inspection of boilers, receivers and lifts', text: 'Examination of steam boilers, steam receivers, air receivers (including medical air), and bed and passenger lifts at the intervals the OSH Act sets, with non-destructive testing where needed.', guide: '/dosh/occupational-safety-and-health-act-2007' },
      { name: 'Safety and health audits', text: 'The annual safety and health audit required under the OSH Act, covering clinical areas, laboratories, laundry, kitchens, stores and maintenance.', guide: '/dosh/occupational-safety-and-health-act-2007' },
      { name: 'Hazardous substances', text: 'Assessing the disinfectants, laboratory reagents and other chemicals staff work with, and the controls and safety data sheets the rules require.', guide: '/dosh/legal-notice-60-of-2007-hazardous-substances-rules' },
      { name: 'Energy audits', text: 'Hospitals run steam, hot water, cooling and lighting around the clock. Those above 180,000 kWh a year must be audited at least every four years.', guide: '/guides/energy-management-regulations-2025' },
    ],
    calendarTitle: 'A hospital’s compliance calendar',
    calendarIntro: 'The recurring obligations most Kenyan hospitals have to track. Which apply to you depends on your size, plant and energy use.',
    calendar: [
      ['Renew workplace registration with DOSHS', 'Every year', '/dosh/legal-notice-51-of-2022-registration-of-workplace-premises'],
      ['Fire safety audit', 'At least every 12 months', '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules'],
      ['Inspect fire detection and alarm systems', 'At least every 12 months', '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules'],
      ['Safety and health audit', 'At least every 12 months', '/dosh/occupational-safety-and-health-act-2007'],
      ['Examine bed and passenger lifts', 'At least every 6 months', '/dosh/occupational-safety-and-health-act-2007'],
      ['Examine steam boilers', 'At least every 12 months', '/dosh/occupational-safety-and-health-act-2007'],
      ['Examine steam and air receivers (including medical air)', 'At least every 24 months', '/dosh/occupational-safety-and-health-act-2007'],
      ['Medical examinations of workers exposed to hazards', 'As the Rules require', '/dosh/legal-notice-24-of-2005-medical-examination-rules'],
      ['Safety and health committee inspection (20 or more workers)', 'At least every 3 months', '/dosh/legal-notice-31-of-2004-safety-and-health-committees-rules'],
      ['Environmental audit report to NEMA', 'Every year', '/guides/environmental-audit-kenya'],
      ['Energy audit (above 180,000 kWh a year)', 'At least every 4 years', '/guides/energy-management-regulations-2025'],
    ],
    clientsTitle: 'Hospitals we work with',
    clients: [
      ['Aga Khan University Hospital', '/logos/agakhan-logo.png'],
      ['Kenyatta National Hospital', '/logos/KNH-logo.png'],
      ['Moi Teaching & Referral Hospital', '/logos/moi-referral-logo.png'],
    ],
    templatesTitle: 'Free templates for your hospital',
    templates: ['risk-assessment-template', 'incident-report-form', 'safety-committee-meeting-minutes-template'],
    faqs: [
      { q: 'Does a hospital need an annual fire safety audit in Kenya?', a: 'Yes. Hospitals are workplaces, and the Fire Risk Reduction Rules (Legal Notice 59 of 2007) require a fire safety audit by an approved fire safety auditor at least once every 12 months, with the report sent to DOSHS.' },
      { q: 'How often must hospital boilers and air receivers be examined?', a: 'Under the OSH Act, steam boilers must be examined by an approved plant examiner at least every 12 months, and steam and air receivers at least every 24 months. Lifts must be examined at least every six months.' },
      { q: 'Does a hospital need a safety and health committee?', a: 'Yes, if it employs 20 or more people. The committee must include management and worker representatives and inspect the workplace at least every three months.' },
      { q: 'Does a hospital need an energy audit?', a: 'If it uses more than 180,000 kWh of electrical and thermal energy a year, yes. Under the Energy (Energy Management) Regulations, 2025 it must be audited by a licensed energy auditor at least once every four years.' },
    ],
    cta: { heading: 'Is your hospital’s fire safety audit due?', text: 'Tell us about your facility and we will tell you which audits and inspections are due, and plan them around clinical work.' },
  },
  // ------------------------------------------------------------ Schools and education
  {
    slug: 'schools-and-education',
    name: 'Schools and Education',
    summary:
      'Fire safety audits and drills for classrooms and dormitories, first aid training and audits, and laboratory chemical safety for schools.',
    title: 'Fire Safety and Compliance for Kenyan Schools',
    seoTitle: 'School Fire Safety Audits & Compliance Kenya | Mvono Consultants',
    metaDescription:
      'Fire safety audits, evacuation drills, first aid training, safety audits and statutory inspections for schools, colleges and universities in Kenya.',
    keywords: [
      'school fire safety audit Kenya',
      'boarding school fire safety Kenya',
      'school safety audit Kenya',
      'fire drill training schools Kenya',
      'first aid training schools Kenya',
      'DOSH compliance schools',
    ],
    intro:
      'Dormitories full of sleeping students, laboratories with chemicals, kitchens and boilers that feed hundreds: schools carry real fire and safety risks. We help schools, colleges and universities manage them and meet their DOSHS obligations.',
    serviceName: 'Fire safety and compliance services for schools',
    audience: 'Schools, colleges and universities',
    servicesTitle: 'What we do for schools',
    servicesIntro:
      'A school is a workplace for its teachers and staff under the OSH Act, and a place of safety for its students. Fire safety comes first, especially where students sleep on site.',
    services: [
      { name: 'Fire safety audits and fire risk assessments', text: 'The annual fire safety audit every workplace needs under the Fire Risk Reduction Rules, with particular attention to dormitories, escape routes, exits and fire detection.', guide: '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules' },
      { name: 'Fire drills and evacuation training', text: 'Training for staff and fire marshals, and evacuation drills for classrooms and dormitories, by day and at night.', guide: '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules' },
      { name: 'First aid training and audits', text: 'Training and annual recertification of staff first aiders, and the annual first aid audit under the First Aid in the Workplace Regulations, 2024.', guide: '/dosh/legal-notice-79-of-2024-first-aid-in-the-workplace-regulations' },
      { name: 'Safety and health audits', text: 'The annual safety and health audit required under the OSH Act, covering classrooms, laboratories, workshops, kitchens, laundries, stores and grounds.', guide: '/dosh/occupational-safety-and-health-act-2007' },
      { name: 'Statutory inspection of boilers and lifts', text: 'Examination of kitchen and laundry steam boilers, air receivers and lifts at the intervals the OSH Act sets.', guide: '/dosh/occupational-safety-and-health-act-2007' },
      { name: 'Laboratory chemicals', text: 'Assessing the chemicals used in science laboratories and stores, and the controls, labelling and safety data sheets the Hazardous Substances Rules require.', guide: '/dosh/legal-notice-60-of-2007-hazardous-substances-rules' },
    ],
    calendarTitle: 'A school’s compliance calendar',
    calendarIntro: 'The recurring obligations most Kenyan schools have to track. Which apply to you depends on your size, plant and energy use.',
    calendar: [
      ['Renew workplace registration with DOSHS', 'Every year', '/dosh/legal-notice-51-of-2022-registration-of-workplace-premises'],
      ['Fire safety audit', 'At least every 12 months', '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules'],
      ['Inspect fire detection and alarm systems', 'At least every 12 months', '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules'],
      ['First aid audit', 'At least every 12 months', '/dosh/legal-notice-79-of-2024-first-aid-in-the-workplace-regulations'],
      ['Renew first aider certificates', 'Every year', '/dosh/legal-notice-79-of-2024-first-aid-in-the-workplace-regulations'],
      ['Safety and health audit', 'At least every 12 months', '/dosh/occupational-safety-and-health-act-2007'],
      ['Examine steam boilers', 'At least every 12 months', '/dosh/occupational-safety-and-health-act-2007'],
      ['Examine lifts', 'At least every 6 months', '/dosh/occupational-safety-and-health-act-2007'],
      ['Safety and health committee inspection (20 or more workers)', 'At least every 3 months', '/dosh/legal-notice-31-of-2004-safety-and-health-committees-rules'],
      ['Energy audit (above 180,000 kWh a year)', 'At least every 4 years', '/guides/energy-management-regulations-2025'],
    ],
    clientsTitle: 'Schools we work with',
    clients: [],
    templatesTitle: 'Free templates for your school',
    templates: ['risk-assessment-template', 'incident-report-form', 'safety-and-health-policy-template'],
    faqs: [
      { q: 'Does a school need an annual fire safety audit in Kenya?', a: 'Yes. A school is a workplace, and the Fire Risk Reduction Rules (Legal Notice 59 of 2007) require a fire safety audit by an approved fire safety auditor at least once every 12 months, with the report sent to DOSHS.' },
      { q: 'Does a school need trained first aiders?', a: 'Yes. The First Aid in the Workplace Regulations, 2024 (Legal Notice 79 of 2024) apply to workplaces in all sectors. They set how many trained first aiders you need, require certificates to be renewed every year, and require a first aid audit at least once every 12 months.' },
      { q: 'Does a school need a safety and health committee?', a: 'Yes, if it employs 20 or more people. The committee must include management and worker representatives and inspect the workplace at least every three months.' },
      { q: 'Does a school have to register with DOSHS?', a: 'Yes. Every workplace must be registered with the Directorate of Occupational Safety and Health Services and renew the registration every year.' },
    ],
    cta: { heading: 'Is your school’s fire safety audit due?', text: 'Tell us about your school and we will tell you which audits, inspections and training are due, and plan them around the school calendar.' },
  },
];

export function getIndustry(slug) {
  return industries.find((i) => i.slug === slug);
}
