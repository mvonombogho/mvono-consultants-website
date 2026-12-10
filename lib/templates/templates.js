// Free downloadable templates. Each entry drives:
//   - the page at /templates/<slug>
//   - public/downloads/templates/<slug>.docx and .pdf (scripts/generate-templates.mjs)
//
// `document` is the template itself, as a list of blocks:
//   { h: 'Heading' }                         section heading
//   { p: 'Text' }                            paragraph
//   { note: 'Text' }                         shaded guidance note
//   { fields: ['Label', ...] }               label + blank line to fill in
//   { table: { head: [...], rows: [[...]], blankRows: n, widths: [...] } }
//   { checklist: ['Item', ...] }             tick boxes
//   { list: ['Item', ...] }                  bullet list
//   { signatures: ['Role', ...] }            name / signature / date lines

export const templates = [
  // ------------------------------------------------------------ Risk assessment
  {
    slug: 'risk-assessment-template',
    name: 'Workplace Risk Assessment Template',
    summary: 'Identify hazards, rate the risk and record the controls, with a 5×5 risk matrix.',
    seoTitle: 'Free Risk Assessment Template Kenya (Word & PDF) | Mvono Consultants',
    metaDescription:
      'Free workplace risk assessment template for Kenyan employers: hazard identification, 5×5 risk matrix and action plan. Editable Word and printable PDF.',
    keywords: ['risk assessment template Kenya', 'HIRA template', 'hazard identification and risk assessment form', 'risk matrix 5x5', 'OSH risk assessment Kenya'],
    intro:
      'A risk assessment is the foundation of workplace safety: it is how you find what could hurt people and decide what to do about it. This template walks you through it in five steps.',
    legalBasis: [
      { text: 'The Occupational Safety and Health Act, 2007 requires occupiers to assess the risks to the safety and health of the people they employ and to put controls in place.', href: '/dosh/occupational-safety-and-health-act-2007' },
      { text: 'Specific rules also need risk-based decisions, for example the contents of first aid boxes under Legal Notice 79 of 2024.', href: '/dosh/legal-notice-79-of-2024-first-aid-in-the-workplace-regulations' },
    ],
    howTo: [
      'Walk the workplace and list the hazards: anything that could cause harm, from machinery and chemicals to noise, heat, working at height and manual handling.',
      'For each hazard, note who could be harmed and how, including visitors, contractors and the public.',
      'Record the controls already in place, then rate the remaining risk with the 5×5 matrix: likelihood × severity.',
      'For anything rated medium or above, decide what more to do, who will do it and by when.',
      'Review the assessment at least yearly, and whenever something changes: new equipment, a new process, or an accident.',
    ],
    faqs: [
      { q: 'How often should a risk assessment be reviewed?', a: 'Whenever something significant changes, such as new equipment, processes or premises, or after an accident or near miss, and as good practice at least once a year.' },
      { q: 'How does the 5×5 risk matrix work?', a: 'Score the likelihood of harm from 1 (rare) to 5 (almost certain) and the severity from 1 (minor) to 5 (fatal). Multiply them: 1–4 is low, 5–9 medium, 10–16 high and 20–25 very high.' },
    ],
    document: [
      { fields: ['Company name', 'Workplace / site', 'Activity or area assessed', 'Assessed by', 'Date of assessment', 'Next review date'] },
      { h: 'Risk rating matrix' },
      { p: 'Risk rating = Likelihood (L) × Severity (S).' },
      {
        table: {
          head: ['Likelihood ↓ / Severity →', '1 Minor', '2 Moderate', '3 Serious', '4 Major', '5 Fatal'],
          rows: [
            ['5 Almost certain', '5', '10', '15', '20', '25'],
            ['4 Likely', '4', '8', '12', '16', '20'],
            ['3 Possible', '3', '6', '9', '12', '15'],
            ['2 Unlikely', '2', '4', '6', '8', '10'],
            ['1 Rare', '1', '2', '3', '4', '5'],
          ],
        },
      },
      { p: '1–4 Low: manage with existing controls. 5–9 Medium: improve controls when practicable. 10–16 High: act promptly. 20–25 Very high: stop the activity until the risk is reduced.' },
      { h: 'Assessment' },
      {
        table: {
          head: ['Hazard', 'Who might be harmed and how', 'Existing controls', 'L', 'S', 'Rating', 'Further action needed', 'By whom', 'By when'],
          widths: [13, 14, 15, 4, 4, 7, 17, 11, 11],
          blankRows: 10,
        },
      },
      { h: 'Sign-off' },
      { signatures: ['Assessor', 'Manager responsible', 'Worker representative'] },
    ],
  },

  // ------------------------------------------------------------ Safety & health policy
  {
    slug: 'safety-and-health-policy-template',
    name: 'Safety and Health Policy Template',
    summary: 'A ready-to-adapt written safety and health policy: statement, responsibilities and arrangements.',
    seoTitle: 'Free Safety and Health Policy Template Kenya (OSH Act s.7) | Mvono Consultants',
    metaDescription:
      'Free safety and health policy template for Kenya, built on section 7 of the OSH Act 2007: statement, responsibilities and arrangements. Word and PDF.',
    keywords: ['safety and health policy template Kenya', 'OSH policy template', 'health and safety policy statement', 'OSH Act section 7 policy', 'workplace safety policy Kenya'],
    intro:
      'Every occupier in Kenya must have a written safety and health policy. This template gives you the three parts a good policy needs, ready to adapt to your workplace.',
    legalBasis: [
      { text: 'Section 7 of the Occupational Safety and Health Act, 2007 requires the occupier to prepare a written statement of general policy on safety and health, revise it as often as appropriate, and bring it to the attention of all employees.', href: '/dosh/occupational-safety-and-health-act-2007' },
      { text: 'A separate written fire safety policy is required under the Fire Risk Reduction Rules (Legal Notice 59 of 2007).', href: '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules' },
    ],
    howTo: [
      'Replace everything in [square brackets] with your own details, and delete arrangements that do not apply to your workplace.',
      'Name real people in the responsibilities section, not just job titles, and keep it up to date when staff change.',
      'Have the most senior person in the organisation sign and date the statement.',
      'Display the signed statement where workers can see it, and explain it during induction.',
      'Review the policy at least once a year and after any significant change or serious incident.',
    ],
    faqs: [
      { q: 'Is a written safety and health policy a legal requirement in Kenya?', a: 'Yes. Section 7 of the OSH Act, 2007 requires occupiers to prepare a written statement of their general safety and health policy and bring it to the attention of all employees.' },
      { q: 'Who should sign the safety and health policy?', a: 'The most senior person in the organisation, such as the managing director or chief executive, to show that management owns it.' },
    ],
    document: [
      { h: 'Part 1: Statement of policy' },
      { p: '[Company name] is committed to providing a safe and healthy workplace for all our employees, contractors and visitors, and to complying with the Occupational Safety and Health Act, 2007 and the rules made under it.' },
      { p: 'We will:' },
      {
        list: [
          'identify hazards, assess risks and put effective controls in place;',
          'provide and maintain safe plant, equipment and systems of work;',
          'provide the information, instruction, training and supervision our people need;',
          'consult our workers and our safety and health committee on safety and health matters;',
          'provide personal protective equipment where risks cannot be controlled in other ways;',
          'prepare for emergencies, including fire and first aid;',
          'report and investigate accidents, incidents and near misses, and learn from them;',
          'review this policy and our performance at least once a year.',
        ],
      },
      { p: 'Every employee is expected to take reasonable care of their own safety and that of others, to follow safe systems of work, and to report hazards and incidents.' },
      { signatures: ['[Managing Director / CEO]'] },
      { h: 'Part 2: Organisation and responsibilities' },
      {
        table: {
          head: ['Role', 'Name', 'Responsibilities'],
          rows: [
            ['Overall responsibility for safety and health', '', 'Ensures resources are provided and this policy is implemented.'],
            ['Day-to-day responsibility', '', 'Manages risk assessments, inspections, training and records.'],
            ['Safety and health committee chair', '', 'Leads committee meetings and workplace inspections.'],
            ['Fire safety / firefighting team leader', '', 'Fire drills, firefighting equipment checks, evacuation.'],
            ['First aiders', '', 'First aid response; keeping first aid boxes stocked.'],
            ['Supervisors', '', 'Ensuring safe working in their areas; reporting incidents.'],
            ['All employees', '', 'Working safely, using PPE, reporting hazards and incidents.'],
          ],
          widths: [30, 20, 50],
        },
      },
      { h: 'Part 3: Arrangements' },
      {
        table: {
          head: ['Arrangement', 'How we do it in our workplace'],
          rows: [
            ['Risk assessment', '[Who carries them out, how often they are reviewed]'],
            ['Workplace registration', '[Certificate renewed annually with DOSHS]'],
            ['Safety and health audit', '[Annual audit by a safety and health advisor]'],
            ['Training and induction', '[Induction for new staff; refresher training]'],
            ['Safety and health committee', '[Membership, meeting frequency, inspections]'],
            ['Fire safety', '[Fire safety policy, annual fire safety audit, drills]'],
            ['First aid', '[Number of first aiders, location of first aid boxes]'],
            ['Accident and incident reporting', '[Internal reporting; notification to DOSHS]'],
            ['Plant and equipment', '[Maintenance; statutory examinations by an approved person]'],
            ['Hazardous substances', '[Safety data sheets, storage, exposure monitoring]'],
            ['Personal protective equipment', '[Issue, training, replacement]'],
            ['Contractors and visitors', '[Induction, permits to work, supervision]'],
            ['Consultation with workers', '[Committee, toolbox talks, notice boards]'],
            ['Monitoring and review', '[Inspections, audits, annual policy review]'],
          ],
          widths: [30, 70],
        },
      },
      { fields: ['Date of issue', 'Date of next review'] },
    ],
  },

  // ------------------------------------------------------------ JSA
  {
    slug: 'job-safety-analysis-template',
    name: 'Job Safety Analysis (JSA) Template',
    summary: 'Break a task into steps, spot the hazards in each step and agree the controls before work starts.',
    seoTitle: 'Free Job Safety Analysis (JSA) Template Kenya | Mvono Consultants',
    metaDescription:
      'Free job safety analysis (JSA / job hazard analysis) template: break a task into steps, identify hazards and agree controls before work starts. Word and PDF.',
    keywords: ['job safety analysis template', 'JSA form', 'job hazard analysis template', 'task risk assessment form', 'JSA Kenya'],
    intro:
      'A job safety analysis looks at one specific task, step by step, so the people doing it agree how to do it safely before they start. It is ideal for non-routine, high-risk or new jobs.',
    legalBasis: [
      { text: 'A JSA is one practical way to meet the duty under the OSH Act, 2007 to assess risks and provide safe systems of work.', href: '/dosh/occupational-safety-and-health-act-2007' },
    ],
    howTo: [
      'Pick the task and gather the people who will do it, ideally including someone experienced in it.',
      'Break the task into its basic steps, in order. Keep each step short: a verb and an object.',
      'For each step, list what could go wrong and who could be hurt.',
      'Agree the controls for each hazard, including PPE, permits and isolation, and who is responsible.',
      'Everyone doing the job signs the JSA before starting. Stop and review it if conditions change.',
    ],
    faqs: [
      { q: 'What is the difference between a JSA and a risk assessment?', a: 'A risk assessment covers the hazards of a workplace or activity as a whole. A JSA zooms in on one task and goes through it step by step with the people who will do it.' },
      { q: 'When should a JSA be done?', a: 'Before non-routine, high-risk or unfamiliar tasks, such as work at height, confined spaces, hot work or maintenance on live plant, and whenever a task changes.' },
    ],
    document: [
      { fields: ['Job / task', 'Location', 'Date', 'Prepared by', 'Supervisor', 'Permit to work reference (if any)'] },
      { h: 'Personal protective equipment required' },
      { checklist: ['Safety helmet', 'Safety boots', 'Gloves', 'Eye protection', 'Hearing protection', 'High-visibility clothing', 'Respiratory protection', 'Fall arrest harness', 'Other: ______________'] },
      { h: 'Job steps, hazards and controls' },
      { table: { head: ['#', 'Job step', 'Potential hazards', 'Controls', 'Responsible'], widths: [5, 22, 25, 33, 15], blankRows: 10 } },
      { h: 'Team sign-on' },
      { p: 'I have read and understood this JSA and will follow the controls.' },
      { table: { head: ['Name', 'Signature', 'Date'], blankRows: 6 } },
    ],
  },

  // ------------------------------------------------------------ Incident report
  {
    slug: 'incident-report-form',
    name: 'Accident and Incident Report Form',
    summary: 'Record accidents, dangerous occurrences and near misses, with the DOSHS notification deadlines built in.',
    seoTitle: 'Free Accident & Incident Report Form Kenya (DOSH Reporting) | Mvono Consultants',
    metaDescription:
      'Free accident and incident report form for Kenya, with the OSH Act s.21 deadlines to notify DOSHS: 24 hours for fatal accidents, 7 days for others.',
    keywords: ['incident report form Kenya', 'accident report form template', 'near miss report form', 'DOSH accident reporting', 'workplace accident report Kenya'],
    intro:
      'When something goes wrong at work, the first hours matter: get the facts down while they are fresh, and know when the law requires you to notify DOSHS. This form helps with both.',
    legalBasis: [
      { text: 'Section 21 of the OSH Act, 2007: a fatal accident must be notified to the area occupational safety and health officer within 24 hours and in writing within 7 days. Other accidents, dangerous occurrences and occupational poisoning must be reported in writing within 7 days.', href: '/dosh/occupational-safety-and-health-act-2007' },
      { text: 'Work injuries also have compensation consequences for the employer.', href: '/guides/work-injury-benefits-act-2007' },
    ],
    howTo: [
      'Make the scene safe and get first aid or medical help first.',
      'Complete the form as soon as possible, ideally the same day, while memories are fresh. Record facts, not blame.',
      'Check whether the incident must be notified to DOSHS, and diary the deadline.',
      'Investigate the root causes, agree corrective actions, and follow them up.',
      'Keep the completed form with your safety records. This internal form does not replace the notification form DOSHS prescribes.',
    ],
    faqs: [
      { q: 'How quickly must a workplace accident be reported to DOSHS?', a: 'A fatal accident within 24 hours to the area occupational safety and health officer, then in writing within 7 days. Other accidents, dangerous occurrences and occupational poisoning in writing within 7 days (OSH Act section 21).' },
      { q: 'Should near misses be reported?', a: 'They are not always notifiable to DOSHS, but recording them internally is one of the best ways to prevent the next accident.' },
    ],
    document: [
      { note: 'Notify DOSHS: FATAL accident: area OSH officer within 24 hours, then in writing within 7 days. Other accidents, dangerous occurrences and occupational poisoning: in writing within 7 days (OSH Act s.21). This internal form does not replace the prescribed notification.' },
      { h: '1. Type of event' },
      { checklist: ['Fatal accident', 'Injury requiring medical treatment / time off', 'First aid case only', 'Dangerous occurrence', 'Occupational disease / poisoning', 'Near miss', 'Property damage only'] },
      { h: '2. When and where' },
      { fields: ['Date of incident', 'Time', 'Exact location', 'Date reported', 'Reported to'] },
      { h: '3. Person(s) affected' },
      { fields: ['Name', 'Job title / department', 'Employee, contractor or visitor', 'Nature of injury and part of body', 'Treatment given (first aid / hospital)', 'Days off work (if known)'] },
      { h: '4. What happened' },
      { p: 'Describe the sequence of events, the task being done, and the equipment or substances involved.' },
      { table: { head: ['Description'], blankRows: 6 } },
      { h: '5. Witnesses' },
      { table: { head: ['Name', 'Contact', 'Statement attached? (Y/N)'], blankRows: 3 } },
      { h: '6. Causes and corrective actions' },
      { table: { head: ['Immediate and root causes', 'Corrective action', 'Responsible', 'Due date', 'Done'], widths: [28, 30, 16, 14, 12], blankRows: 5 } },
      { h: '7. Notification' },
      { fields: ['Notifiable to DOSHS? (Y/N)', 'Date notified', 'Notified by', 'Insurer notified (date)'] },
      { signatures: ['Person completing report', 'Supervisor / manager'] },
    ],
  },

  // ------------------------------------------------------------ Toolbox talks
  {
    slug: 'toolbox-talk-topics-and-record',
    name: 'Toolbox Talk Topics and Attendance Record',
    summary: '30 practical toolbox talk topics plus a record sheet to show who attended.',
    seoTitle: 'Toolbox Talk Topics + Free Attendance Record Form | Mvono Consultants',
    metaDescription:
      '30 toolbox talk topics for Kenyan workplaces, from fire safety and manual handling to working at height, plus a free toolbox talk attendance record form.',
    keywords: ['toolbox talk topics', 'toolbox talk record form', 'safety talk topics', 'toolbox meeting template', 'safety briefing topics Kenya'],
    intro:
      'A toolbox talk is a short, informal safety briefing, usually 10–15 minutes at the start of a shift. Here are 30 topics to keep them fresh, and a form to record each talk.',
    legalBasis: [
      { text: 'The OSH Act, 2007 requires employers to provide the information, instruction and training workers need to work safely. Recorded toolbox talks help show you do.', href: '/dosh/occupational-safety-and-health-act-2007' },
      { text: 'Fire safety instruction for all workers is required under Legal Notice 59 of 2007.', href: '/dosh/legal-notice-59-of-2007-fire-risk-reduction-rules' },
    ],
    howTo: [
      'Pick one topic that fits the work happening this week, or something that has just gone wrong.',
      'Keep it short and practical: show the equipment, walk to the hazard, ask questions.',
      'Invite workers to raise concerns, and note any actions.',
      'Record the topic, the presenter and everyone who attended, and keep the records.',
    ],
    faqs: [
      { q: 'How long should a toolbox talk be?', a: 'Usually 10 to 15 minutes. Long enough to cover one topic properly, short enough to keep attention.' },
      { q: 'Do toolbox talks need to be recorded?', a: 'Recording them is good practice: it shows inspectors and auditors that workers were instructed, and helps you track who has covered which topics.' },
    ],
    document: [
      { h: '30 toolbox talk topics' },
      {
        list: [
          'Fire prevention and what to do if you discover a fire',
          'Using a fire extinguisher (and when not to)',
          'Evacuation routes and the assembly point',
          'First aid: who our first aiders are and where the boxes are',
          'Reporting accidents, incidents and near misses',
          'Manual handling and safe lifting',
          'Slips, trips and falls: housekeeping',
          'Working at height and ladder safety',
          'Scaffold safety',
          'Personal protective equipment: use, care and limits',
          'Hearing protection in noisy areas',
          'Eye and face protection',
          'Chemical safety and reading safety data sheets',
          'Safe storage of flammable substances',
          'Electrical safety and isolation (lock-out / tag-out)',
          'Machine guarding',
          'Hand and power tool safety',
          'Forklift and vehicle safety on site',
          'Lifting operations and slinging',
          'Confined spaces',
          'Hot work (welding, cutting, grinding)',
          'Compressed gas cylinders',
          'Heat stress and staying hydrated',
          'Dust and respiratory protection',
          'Fatigue and shift work',
          'Alcohol and drugs at work',
          'Stress and mental wellbeing',
          'Permit-to-work systems',
          'Visitors and contractors on site',
          'Emergency phone numbers and raising the alarm',
        ],
      },
      { h: 'Toolbox talk record' },
      { fields: ['Topic', 'Date', 'Time / duration', 'Location', 'Presenter'] },
      { p: 'Key points covered:' },
      { table: { head: ['Key points'], blankRows: 4 } },
      { p: 'Issues raised and actions:' },
      { table: { head: ['Issue raised', 'Action', 'By whom', 'By when'], blankRows: 3 } },
      { h: 'Attendance' },
      { table: { head: ['#', 'Name', 'Job / department', 'Signature'], widths: [6, 34, 30, 30], rows: Array.from({ length: 15 }, (_, i) => [String(i + 1), '', '', '']) } },
    ],
  },

  // ------------------------------------------------------------ Committee minutes
  {
    slug: 'safety-committee-meeting-minutes-template',
    name: 'Safety and Health Committee Minutes Template',
    summary: 'An agenda and minutes format for safety and health committee meetings, with an action log.',
    seoTitle: 'Free Safety Committee Meeting Minutes Template Kenya | Mvono Consultants',
    metaDescription:
      'Free safety and health committee minutes template for Kenyan workplaces (OSH Act s.9, LN 31 of 2004): agenda, inspections, incidents and action log.',
    keywords: ['safety committee minutes template', 'safety and health committee meeting agenda', 'OSH committee minutes Kenya', 'safety meeting minutes template', 'LN 31 of 2004 committee'],
    intro:
      'A safety and health committee is only as good as its follow-through. This template gives your meetings a clear agenda and an action log, so decisions get done.',
    legalBasis: [
      { text: 'Workplaces with 20 or more workers must have a safety and health committee (OSH Act s.9).', href: '/dosh/occupational-safety-and-health-act-2007' },
      { text: 'The Safety and Health Committees Rules (Legal Notice 31 of 2004) set out how committees are formed, meet, keep minutes and inspect the workplace.', href: '/dosh/legal-notice-31-of-2004-safety-and-health-committees-rules' },
    ],
    howTo: [
      'Circulate the agenda with written notice before the meeting.',
      'Record attendance, and check that both management and worker representatives are present.',
      'Go through open actions first, then new incidents and inspection findings.',
      'Give every action an owner and a due date in the action log.',
      'Post a summary of decisions and actions where workers can see it, and file the signed minutes.',
    ],
    faqs: [
      { q: 'Who sits on a safety and health committee?', a: 'Equal numbers of management representatives, appointed by the occupier, and worker representatives, elected by the workers.' },
      { q: 'What should safety committee minutes include?', a: 'Attendance, matters arising from the last meeting, incidents since the last meeting, inspection findings, new issues, and an action log with owners and due dates.' },
    ],
    document: [
      { fields: ['Company / workplace', 'Meeting number', 'Date', 'Time', 'Venue', 'Chairperson', 'Secretary'] },
      { h: 'Attendance' },
      { table: { head: ['Name', 'Management or worker representative', 'Present / apology'], blankRows: 8 } },
      { h: 'Agenda' },
      {
        list: [
          'Opening and confirmation of the minutes of the previous meeting',
          'Matters arising and review of open actions',
          'Accidents, incidents and near misses since the last meeting',
          'Findings of the latest workplace inspection',
          'Audits, statutory examinations and training due',
          'New safety and health concerns raised by workers',
          'Any other business',
          'Date of next meeting',
        ],
      },
      { h: 'Minutes' },
      { table: { head: ['Item', 'Discussion and decisions'], widths: [20, 80], blankRows: 8 } },
      { h: 'Action log' },
      { table: { head: ['#', 'Action', 'Responsible', 'Due date', 'Status'], widths: [6, 44, 18, 16, 16], blankRows: 8 } },
      { fields: ['Date of next meeting', 'Date summary posted for workers'] },
      { signatures: ['Chairperson', 'Secretary'] },
    ],
  },
];

export function getTemplate(slug) {
  return templates.find((t) => t.slug === slug);
}
