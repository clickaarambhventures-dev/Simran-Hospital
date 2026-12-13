export interface SpecialtyItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  posterSubtitle?: string;
  isActivePosterDept: boolean;
  category: 'centre' | 'specialty';
  showInHomeGrid: boolean;
  tagline: string;
  summary: string;
  description: string;
  highlights: string[];
  procedures: string[];
  equipment: string[];
  iconName: string;
  accentColor: string;
  visualTheme:
    | 'cardiac'
    | 'surgery'
    | 'imaging'
    | 'ortho'
    | 'critical'
    | 'gastro'
    | 'medicine'
    | 'mother'
    | 'neuro'
    | 'renal'
    | 'respiratory'
    | 'emergency'
    | 'dental'
    | 'ent';
  stats: { label: string; value: string }[];
}

export const SPECIALTIES: SpecialtyItem[] = [
  // 6 Core Poster Departments (Active)
  {
    id: 'gynaecology-obstetrics',
    slug: 'gynaecology-and-obstetric',
    title: 'Gynaecology',
    shortTitle: 'Gynaecology',
    posterSubtitle: "Women's & Obstetric Care",
    isActivePosterDept: true,
    category: 'specialty',
    showInHomeGrid: true,
    tagline: "Compassionate maternity, high-risk pregnancy & women's wellness care",
    summary:
      'Comprehensive antenatal care, normal & high-risk deliveries, and women’s gynaecological healthcare at CGHS rates.',
    description:
      'At Simran Hospital, our Department of Gynaecology delivers safe, compassionate care across every stage of womanhood—from antenatal monitoring and safe deliveries to gynaecological consultations.',
    highlights: [
      '24x7 Labour & Delivery Suites with fetal monitoring',
      'High-risk maternity & obstetric emergency backup',
      'Gynaecological wellness, PCOS & fibroid care',
      'Affordable treatment at CGHS rates',
    ],
    procedures: [
      'Normal Delivery & Painless Labour Support',
      'High-Risk Pregnancy & C-Section Management',
      'Gynaecological Laparoscopy & Hysterectomy',
      'Antenatal & Postnatal Care',
    ],
    equipment: ['4D Obstetric Ultrasound', 'CTG Fetal Monitors', 'Modern Labour Suites'],
    iconName: 'Baby',
    accentColor: '#006c28',
    visualTheme: 'mother',
    stats: [
      { label: 'Maternity Care', value: '24x7' },
      { label: 'Billing', value: 'CGHS Rates' },
      { label: 'OPD', value: 'Active' },
    ],
  },
  {
    id: 'internal-medicine',
    slug: 'simran-centre-for-internal-medicine',
    title: 'General Medicine',
    shortTitle: 'General Medicine',
    posterSubtitle: 'General Healthcare',
    isActivePosterDept: true,
    category: 'centre',
    showInHomeGrid: true,
    tagline: 'Comprehensive general healthcare, fever, diabetes & chronic care',
    summary:
      'Complete adult outpatient and inpatient healthcare for infections, diabetes, hypertension, and lifestyle conditions.',
    description:
      'Serving as the clinical foundation of Simran Hospital, our General Medicine department diagnoses acute fevers, chronic lifestyle disorders, and multi-system illnesses with transparent CGHS-rate care.',
    highlights: [
      'Comprehensive Diabetes, BP & Thyroid Management',
      'Acute fever, infection & seasonal illness care',
      'Preventive health checkups & adult care',
      'Seamless inpatient ward & ICU coordination',
    ],
    procedures: [
      'Metabolic & Chronic Disease Management',
      'Infectious Disease & Fever Workup',
      'Hypertension & Cardiac Risk Evaluation',
      'Pre-Operative Medical Fitness',
    ],
    equipment: ['ECG & Point-of-Care Diagnostics', 'Central Pathology Lab', '24x7 Ward Monitoring'],
    iconName: 'ClipboardPlus',
    accentColor: '#006c28',
    visualTheme: 'medicine',
    stats: [
      { label: 'OPD Consults', value: 'Daily' },
      { label: 'Lab Support', value: '24x7' },
      { label: 'Billing', value: 'CGHS Rates' },
    ],
  },
  {
    id: 'mother-and-child',
    slug: 'simran-centre-for-mother-and-child',
    title: 'Pediatrics',
    shortTitle: 'Pediatrics',
    posterSubtitle: 'Child Healthcare',
    isActivePosterDept: true,
    category: 'centre',
    showInHomeGrid: true,
    tagline: 'Dedicated newborn, infant & child healthcare with warmth and safety',
    summary:
      'Child healthcare, immunization clinic, paediatric fever & respiratory care, and neonatal support.',
    description:
      'Designed around comfort and clinical vigilance, our Pediatrics department cares for newborns, infants, children, and adolescents across preventive immunizations and acute paediatric illnesses.',
    highlights: [
      'Child-friendly OPD & paediatric emergency care',
      'Newborn stabilization & neonatal care unit',
      'Complete childhood vaccination & growth tracking',
      'Paediatric respiratory & infection management',
    ],
    procedures: [
      'Newborn Checkup & Neonatal Care',
      'Childhood Immunization & Growth Monitoring',
      'Paediatric Fever & Asthma Management',
      'Nutritional & Adolescent Counselling',
    ],
    equipment: ['Infant Warmers', 'LED Phototherapy Units', 'Paediatric Multipara Monitors'],
    iconName: 'HeartHandshake',
    accentColor: '#006c28',
    visualTheme: 'mother',
    stats: [
      { label: 'Child Care', value: '24x7' },
      { label: 'Vaccination', value: 'Daily' },
      { label: 'Billing', value: 'CGHS Rates' },
    ],
  },
  {
    id: 'emergency-services',
    slug: 'emergency-and-trauma-centre',
    title: 'Emergency',
    shortTitle: 'Emergency',
    posterSubtitle: 'Emergency Services',
    isActivePosterDept: true,
    category: 'specialty',
    showInHomeGrid: true,
    tagline: 'Rapid Golden-Hour emergency triage and life-saving response 24x7',
    summary:
      'Round-the-clock emergency bay for cardiac, respiratory, poisoning, stroke, and acute medical stabilization.',
    description:
      'Our Emergency Services unit operates round the clock with trained emergency teams to stabilize acute chest pain, breathlessness, high fever, stroke, and critical medical emergencies within minutes of arrival.',
    highlights: [
      '24x7 Rapid Emergency Triage & Stabilization',
      'Direct access to Critical Care (ICU) & Labs',
      'Ambulance & pre-hospital emergency coordination',
      'Immediate airway & cardiac life support',
    ],
    procedures: [
      'Acute Cardiac & Respiratory Resuscitation',
      'Emergency Airway & Ventilator Stabilization',
      'Acute Poisoning & Anaphylaxis Management',
      'Rapid Diagnostic Triage',
    ],
    equipment: ['Multipara Crash Carts', 'Defibrillators & ECG', 'Oxygen & Suction Central Lines'],
    iconName: 'Ambulance',
    accentColor: '#e53d34',
    visualTheme: 'emergency',
    stats: [
      { label: 'Triage', value: '< 3 Min' },
      { label: 'Availability', value: '24x7' },
      { label: 'Helpline', value: 'Active' },
    ],
  },
  {
    id: 'trauma-care',
    slug: 'trauma-care',
    title: 'Trauma',
    shortTitle: 'Trauma',
    posterSubtitle: 'Accident & Injury Care',
    isActivePosterDept: true,
    category: 'specialty',
    showInHomeGrid: true,
    tagline: 'Immediate accident, fracture, burn & surgical injury stabilization',
    summary:
      'Dedicated accident and injury care unit for road traffic injuries, fractures, wounds, and polytrauma.',
    description:
      'Located right along N.H. 28 at Shokhara, Barauni, our Trauma unit provides rapid accident and injury stabilization—handling fractures, lacerations, head injuries, and urgent surgical trauma care.',
    highlights: [
      'Highway-accessible accident & injury care along N.H. 28',
      'Rapid fracture immobilization & wound suturing',
      '24x7 surgical & orthopaedic trauma support',
      'Seamless transfer to Critical Care (ICU) when needed',
    ],
    procedures: [
      'Polytrauma Resuscitation & Bleeding Control',
      'Fracture Splinting & Emergency Fixation',
      'Major Wound & Burn Initial Management',
      'Head & Spine Injury Stabilization',
    ],
    equipment: ['Trauma Resuscitation Bay', 'Bedside Portable X-Ray', 'Emergency OT Readiness'],
    iconName: 'Bone',
    accentColor: '#e53d34',
    visualTheme: 'ortho',
    stats: [
      { label: 'Location', value: 'N.H. 28' },
      { label: 'Trauma Bay', value: '24x7' },
      { label: 'Billing', value: 'CGHS Rates' },
    ],
  },
  {
    id: 'critical-care',
    slug: 'simran-centre-for-critical-care',
    title: 'Critical Care (ICU)',
    shortTitle: 'Critical Care (ICU)',
    posterSubtitle: 'Critical Patient Care Unit',
    isActivePosterDept: true,
    category: 'centre',
    showInHomeGrid: true,
    tagline: '24x7 monitored Intensive Care Unit for critically ill patients',
    summary:
      '20+ monitored ICU beds with ventilators, central telemetry, and round-the-clock critical care nursing.',
    description:
      'Critical illness requires constant vigilance. Simran Hospital’s Critical Care (ICU) provides 24x7 continuous bedside monitoring, ventilator life support, and strict infection-control protocols.',
    highlights: [
      '20+ dedicated Critical Care ICU beds',
      '24x7 continuous multipara monitoring & nursing',
      'Invasive & non-invasive ventilator support',
      'Structured daily family counselling & transparent updates',
    ],
    procedures: [
      'Invasive & Non-Invasive Mechanical Ventilation',
      'Severe Sepsis & Multi-Organ Support',
      'Post-Trauma & Post-Surgical Intensive Care',
      'Central Line & Hemodynamic Monitoring',
    ],
    equipment: ['ICU Ventilators', 'Central Telemetry Stations', 'Infusion Pumps & ABG'],
    iconName: 'Activity',
    accentColor: '#e53d34',
    visualTheme: 'critical',
    stats: [
      { label: 'ICU Beds', value: '20+' },
      { label: 'Monitoring', value: '24x7' },
      { label: 'Billing', value: 'CGHS Rates' },
    ],
  },

  // Upcoming Departments (Marked "Soon")
  {
    id: 'heart-centre',
    slug: 'simran-advanced-heart-centre',
    title: 'Simran Advanced Heart Centre',
    shortTitle: 'Cardiology & Heart Care',
    isActivePosterDept: false,
    category: 'centre',
    showInHomeGrid: false,
    tagline: 'Interventional cardiology & cardiac care — launching soon',
    summary: 'Advanced cardiac diagnostics and interventional heart care launching soon at Simran Hospital.',
    description: 'Dedicated cardiology services and cardiac diagnostics are coming soon to Simran Hospital.',
    highlights: ['Coming Soon at Simran Hospital'],
    procedures: ['Cardiac Care Services (Soon)'],
    equipment: ['Cath Lab & Echo Suite (Soon)'],
    iconName: 'HeartPulse',
    accentColor: '#006c28',
    visualTheme: 'cardiac',
    stats: [{ label: 'Status', value: 'Soon' }],
  },
  {
    id: 'advanced-surgery',
    slug: 'simran-centre-for-advanced-surgery',
    title: 'General & Laparoscopic Surgery',
    shortTitle: 'Advanced Surgery',
    isActivePosterDept: false,
    category: 'centre',
    showInHomeGrid: false,
    tagline: 'Minimally invasive laparoscopic & surgical care — launching soon',
    summary: 'Laparoscopic and general surgical services coming soon to Simran Hospital.',
    description: 'Minimally invasive laparoscopic and surgical suites are launching soon.',
    highlights: ['Coming Soon at Simran Hospital'],
    procedures: ['Laparoscopic Surgery (Soon)'],
    equipment: ['Modular OT Suite (Soon)'],
    iconName: 'Scissors',
    accentColor: '#006c28',
    visualTheme: 'surgery',
    stats: [{ label: 'Status', value: 'Soon' }],
  },
  {
    id: 'advanced-imaging',
    slug: 'simran-centre-for-advanced-imaging',
    title: 'Advanced Imaging & Radiology',
    shortTitle: 'Advanced Imaging',
    isActivePosterDept: false,
    category: 'centre',
    showInHomeGrid: false,
    tagline: 'High-definition MRI, CT & radiology — launching soon',
    summary: 'Expanded CT & MRI diagnostic imaging services launching soon.',
    description: 'Advanced radiology and imaging expansion is launching soon at Simran Hospital.',
    highlights: ['Coming Soon at Simran Hospital'],
    procedures: ['MRI & CT Diagnostics (Soon)'],
    equipment: ['Imaging Wing (Soon)'],
    iconName: 'ScanLine',
    accentColor: '#006c28',
    visualTheme: 'imaging',
    stats: [{ label: 'Status', value: 'Soon' }],
  },
  {
    id: 'gastroenterology',
    slug: 'simran-centre-for-gastroenterology',
    title: 'Gastroenterology',
    shortTitle: 'Gastroenterology',
    isActivePosterDept: false,
    category: 'centre',
    showInHomeGrid: false,
    tagline: 'Digestive, liver & endoscopy clinic — launching soon',
    summary: 'Digestive health and therapeutic endoscopy services launching soon.',
    description: 'Gastroenterology and hepatology clinic details will be updated soon.',
    highlights: ['Coming Soon at Simran Hospital'],
    procedures: ['Endoscopy & Liver Care (Soon)'],
    equipment: ['Endoscopy Suite (Soon)'],
    iconName: 'Stethoscope',
    accentColor: '#006c28',
    visualTheme: 'gastro',
    stats: [{ label: 'Status', value: 'Soon' }],
  },
  {
    id: 'neurosurgery',
    slug: 'simran-centre-for-neurosurgery',
    title: 'Neurology & Neurosurgery',
    shortTitle: 'Neurosurgery',
    isActivePosterDept: false,
    category: 'centre',
    showInHomeGrid: false,
    tagline: 'Brain, spine & neurosciences — launching soon',
    summary: 'Dedicated brain, spine, and stroke care department launching soon.',
    description: 'Neurology and neurosurgery clinic schedules will be updated soon.',
    highlights: ['Coming Soon at Simran Hospital'],
    procedures: ['Brain & Spine Care (Soon)'],
    equipment: ['Neuro Microscope (Soon)'],
    iconName: 'Brain',
    accentColor: '#006c28',
    visualTheme: 'neuro',
    stats: [{ label: 'Status', value: 'Soon' }],
  },
  {
    id: 'renal-urology',
    slug: 'simran-centre-for-renal-disease-and-urology',
    title: 'Renal Disease & Urology',
    shortTitle: 'Renal & Urology',
    isActivePosterDept: false,
    category: 'centre',
    showInHomeGrid: false,
    tagline: 'Dialysis & urology care — launching soon',
    summary: 'Nephrology, haemodialysis, and urology stone care launching soon.',
    description: 'Renal and urology services are launching soon at Simran Hospital.',
    highlights: ['Coming Soon at Simran Hospital'],
    procedures: ['Dialysis & Urology (Soon)'],
    equipment: ['Dialysis & Laser Unit (Soon)'],
    iconName: 'Droplets',
    accentColor: '#006c28',
    visualTheme: 'renal',
    stats: [{ label: 'Status', value: 'Soon' }],
  },
  {
    id: 'respiratory-medicine',
    slug: 'simran-centre-for-respiratory-medicine',
    title: 'Respiratory Medicine',
    shortTitle: 'Respiratory Medicine',
    isActivePosterDept: false,
    category: 'centre',
    showInHomeGrid: false,
    tagline: 'Pulmonology & chest care — launching soon',
    summary: 'Asthma, COPD, and pulmonary diagnostics launching soon.',
    description: 'Pulmonology and respiratory care department details will be updated soon.',
    highlights: ['Coming Soon at Simran Hospital'],
    procedures: ['Pulmonology Clinic (Soon)'],
    equipment: ['PFT & Bronchoscopy (Soon)'],
    iconName: 'Wind',
    accentColor: '#006c28',
    visualTheme: 'respiratory',
    stats: [{ label: 'Status', value: 'Soon' }],
  },
  {
    id: 'dental',
    slug: 'dental',
    title: 'Dental',
    shortTitle: 'Dental',
    isActivePosterDept: false,
    category: 'specialty',
    showInHomeGrid: false,
    tagline: 'Restorative & cosmetic dental care — launching soon',
    summary: 'Dental and maxillofacial clinic launching soon at Simran Hospital.',
    description: 'Dental department timings and specialist details will be updated soon.',
    highlights: ['Coming Soon at Simran Hospital'],
    procedures: ['Dental Clinic (Soon)'],
    equipment: ['Digital Dental Suite (Soon)'],
    iconName: 'Smile',
    accentColor: '#006c28',
    visualTheme: 'dental',
    stats: [{ label: 'Status', value: 'Soon' }],
  },
  {
    id: 'ent',
    slug: 'ent',
    title: 'ENT',
    shortTitle: 'ENT',
    isActivePosterDept: false,
    category: 'specialty',
    showInHomeGrid: false,
    tagline: 'Ear, nose & throat care — launching soon',
    summary: 'ENT and head-neck care services launching soon at Simran Hospital.',
    description: 'ENT specialist timings and clinic details will be updated soon.',
    highlights: ['Coming Soon at Simran Hospital'],
    procedures: ['ENT Clinic (Soon)'],
    equipment: ['Endoscopic ENT Unit (Soon)'],
    iconName: 'Ear',
    accentColor: '#006c28',
    visualTheme: 'ent',
    stats: [{ label: 'Status', value: 'Soon' }],
  },
  {
    id: 'anesthesia',
    slug: 'anesthesia',
    title: 'Anesthesia',
    shortTitle: 'Anesthesia',
    isActivePosterDept: false,
    category: 'specialty',
    showInHomeGrid: false,
    tagline: 'Perioperative anaesthesia & pain medicine — launching soon',
    summary: 'Perioperative anaesthesia and pain management services.',
    description: 'Department of Anaesthesiology & Pain Medicine details will be updated soon.',
    highlights: ['Coming Soon at Simran Hospital'],
    procedures: ['Pain & Anaesthesia Care (Soon)'],
    equipment: ['Anaesthesia Workstations (Soon)'],
    iconName: 'Syringe',
    accentColor: '#006c28',
    visualTheme: 'critical',
    stats: [{ label: 'Status', value: 'Soon' }],
  },
];

export const ACTIVE_POSTER_DEPARTMENTS = SPECIALTIES.filter((s) => s.isActivePosterDept);
export const UPCOMING_DEPARTMENTS = SPECIALTIES.filter((s) => !s.isActivePosterDept);
export const HOME_GRID_SPECIALTIES = ACTIVE_POSTER_DEPARTMENTS;
export const CENTRES_OF_EXCELLENCE = SPECIALTIES.filter((s) => s.category === 'centre');
export const OTHER_SPECIALTIES = SPECIALTIES.filter((s) => s.category === 'specialty');
