// Single source of truth for hospital content.
// Sourced from the existing site (hrkohlihospital.com) and expanded for the redesign.

export const HOSPITAL = {
  name: 'H.R. Kohli Memorial Hospital',
  legalName: 'Hari Ram Kohli Memorial Hospital',
  tagline: 'Compassionate care. Modern medicine. Since 1995.',
  address: '2 Haridwar Road, Dehradun, Uttarakhand, India - 248001',
  email: 'care@hrkohlihospital.com',
  phone: '+91-9456300063',
  phoneRaw: '+919456300063',
  whatsapp: '+919456300063',
  emergency: '+91-9456300063',
  opdHours: 'Mon – Sat · 10:00 AM – 2:00 PM',
  emergencyHours: '24 × 7',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.6258!2d78.0438!3d30.3157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDE4JzU2LjUiTiA3OMKwMDInMzcuNyJF!5e0!3m2!1sen!2sin!4v1700000000000',
  socials: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
  },
};

export type Doctor = {
  slug: string;
  name: string;
  title: string;
  qualifications: string;
  specialty: string;
  experience: string;
  image: string;
  bio: string;
  expertise: string[];
  schedule: { day: string; hours: string }[];
  timeline: { year: string; milestone: string }[];
  languages: string[];
};

export const DOCTORS: Doctor[] = [
  {
    slug: 'dr-harish-kohli',
    name: 'Dr. Harish Kohli',
    title: 'Director & Senior Orthopaedic Surgeon',
    qualifications: 'MBBS, MS Ortho (Gold Medalist)',
    specialty: 'Orthopaedics',
    experience: '40+ years',
    image:
      'https://hrkohlihospital.com//assets/team/1/main/1686606114_372e5365426a831cfb9e.webp',
    bio: 'Dr. Harish Kohli is the Director of Hari Ram Kohli Memorial Hospital and a senior orthopaedic surgeon with decades of clinical experience. He completed his MBBS and MS in Orthopaedics as a Gold Medalist, and has since dedicated his career to advancing musculoskeletal care across the region.',
    expertise: [
      'Joint replacement surgery',
      'Trauma & fracture care',
      'Spine surgery',
      'Sports injury management',
      'Arthroscopy',
      'Paediatric orthopaedics',
    ],
    schedule: [
      { day: 'Mon – Fri', hours: '10:00 AM – 4:00 PM' },
      { day: 'Saturday', hours: '10:00 AM – 2:00 PM' },
      { day: 'Sunday', hours: 'On-call only' },
    ],
    timeline: [
      { year: '1985', milestone: 'MBBS, Gold Medal' },
      { year: '1989', milestone: 'MS Orthopaedics' },
      { year: '1995', milestone: 'Founded HR Kohli Memorial Hospital' },
      { year: '2015', milestone: 'Introduced advanced arthroscopy unit' },
    ],
    languages: ['English', 'Hindi', 'Punjabi'],
  },
  {
    slug: 'dr-tushar-kohli',
    name: 'Dr. Tushar Kohli',
    title: 'Orthopaedic & Arthroscopy Surgeon',
    qualifications: 'MBBS, MS, DNB',
    specialty: 'Orthopaedics',
    experience: '15+ years',
    image:
      'https://hrkohlihospital.com//assets/team/3/main/1686606145_1ea18d021ef8f94fa821.webp',
    bio: 'Dr. Tushar Kohli is an orthopaedic and arthroscopy surgeon driving the clinical and administrative evolution of the hospital. He specialises in sports medicine, ligament reconstruction, and minimally invasive joint surgery.',
    expertise: [
      'ACL & ligament reconstruction',
      'Shoulder arthroscopy',
      'Rotator cuff repair',
      'Knee replacement',
      'Endoscopic spine surgery',
      'Sports medicine',
    ],
    schedule: [
      { day: 'Mon – Sat', hours: '10:00 AM – 4:00 PM' },
      { day: 'Sunday', hours: 'Closed' },
    ],
    timeline: [
      { year: '2008', milestone: 'MBBS' },
      { year: '2013', milestone: 'MS Orthopaedics' },
      { year: '2015', milestone: 'DNB, Fellowship in Arthroscopy' },
      { year: '2020', milestone: 'Joined HR Kohli leadership team' },
    ],
    languages: ['English', 'Hindi'],
  },
  {
    slug: 'dr-vinita-kohli',
    name: 'Dr. Vinita Kohli',
    title: 'Senior Obstetrician & Gynaecologist',
    qualifications: 'MBBS',
    specialty: 'Obstetrics & Gynaecology',
    experience: '35+ years',
    image:
      'https://hrkohlihospital.com//assets/team/2/main/1686606128_708b911789836ed77c32.webp',
    bio: 'After completing her MBBS from Rajendra Medical College, Ranchi, Dr. Vinita Kohli received further clinical training in obstetrics and has been at the forefront of women’s health in Dehradun for over three decades.',
    expertise: [
      'Antenatal care',
      'High-risk pregnancy management',
      'Normal & C-section deliveries',
      'Gynaecological surgery',
      'Adolescent & menopausal care',
      'Family planning',
    ],
    schedule: [
      { day: 'Mon – Sat', hours: '10:30 AM – 2:00 PM' },
      { day: 'Sunday', hours: 'On-call only' },
    ],
    timeline: [
      { year: '1986', milestone: 'MBBS, Rajendra Medical College' },
      { year: '1995', milestone: 'Joined HR Kohli Memorial Hospital' },
      { year: '2010', milestone: 'Led 5,000+ safe deliveries' },
    ],
    languages: ['English', 'Hindi'],
  },
  {
    slug: 'dr-surabhi-agrawal-kohli',
    name: 'Dr. Surabhi Agrawal Kohli',
    title: 'Obstetrician & Gynaecologist',
    qualifications: 'MBBS, MS',
    specialty: 'Obstetrics & Gynaecology',
    experience: '12+ years',
    image:
      'https://hrkohlihospital.com//assets/team/4/main/1686606160_a1025b657e538fff66aa.webp',
    bio: 'Dr. Surabhi Kohli completed her MBBS from Lady Hardinge Medical College, Delhi and pursued postgraduate training in Obstetrics & Gynaecology with a focus on laparoscopic and minimally invasive procedures.',
    expertise: [
      'Laparoscopic surgery',
      'Infertility evaluation',
      'High-risk obstetrics',
      'PCOS & hormonal disorders',
      'Painless delivery',
      'Cervical screening',
    ],
    schedule: [
      { day: 'Mon – Sat', hours: '10:30 AM – 2:00 PM' },
      { day: 'Sunday', hours: 'Closed' },
    ],
    timeline: [
      { year: '2011', milestone: 'MBBS, Lady Hardinge Medical College' },
      { year: '2015', milestone: 'MS Obstetrics & Gynaecology' },
      { year: '2018', milestone: 'Fellowship in Minimal Access Surgery' },
    ],
    languages: ['English', 'Hindi'],
  },
  {
    slug: 'dr-kanika-kohli-khetan',
    name: 'Dr. Kanika Kohli Khetan',
    title: 'Consultant Dental Surgeon',
    qualifications: 'BDS',
    specialty: 'Dentistry',
    experience: '10+ years',
    image:
      'https://hrkohlihospital.com//assets/team/6/main/1686606189_10ad603f6cf25a6fde83.webp',
    bio: 'Dr. Kanika Kohli Khetan is a consultant dental surgeon at Hari Ram Kohli Memorial Hospital. She completed her BDS from Seema Dental College, Rishikesh and trained in aesthetic and restorative dentistry.',
    expertise: [
      'Cosmetic dentistry',
      'Root canal therapy',
      'Pediatric dentistry',
      'Orthodontics consultation',
      'Dental implants',
      'Smile design',
    ],
    schedule: [
      { day: 'Mon – Sat', hours: '10:30 AM – 2:00 PM' },
      { day: 'Sunday', hours: 'Closed' },
    ],
    timeline: [
      { year: '2013', milestone: 'BDS, Seema Dental College' },
      { year: '2016', milestone: 'Certified in Aesthetic Dentistry' },
    ],
    languages: ['English', 'Hindi'],
  },
  {
    slug: 'dr-harsh-khetan',
    name: 'Dr. Harsh Khetan',
    title: 'Consultant Pathologist',
    qualifications: 'MBBS, MD',
    specialty: 'Pathology & Diagnostics',
    experience: '12+ years',
    image:
      'https://hrkohlihospital.com//assets/team/5/main/1686606174_ea4c8a2f03fa252dcccf.webp',
    bio: 'Dr. Harsh Khetan leads pathology and diagnostics at Khetan Path Lab. He completed his MD in Pathology from Government Medical College, Haldwani, and oversees all laboratory workflows.',
    expertise: [
      'Histopathology',
      'Haematology',
      'Clinical biochemistry',
      'Cytology',
      'Microbiology',
      'Quality assurance',
    ],
    schedule: [
      { day: 'Mon – Sat', hours: '9:00 AM – 6:00 PM' },
      { day: 'Sunday', hours: 'Emergency only' },
    ],
    timeline: [
      { year: '2011', milestone: 'MBBS' },
      { year: '2015', milestone: 'MD Pathology, Government Medical College Haldwani' },
    ],
    languages: ['English', 'Hindi'],
  },
  {
    slug: 'dr-prabhakar-bahukhandi',
    name: 'Dr. Prabhakar Bahukhandi',
    title: 'Senior Anaesthetist',
    qualifications: 'MBBS, MD (Anaesthesia)',
    specialty: 'Anaesthesia & Critical Care',
    experience: '25+ years',
    image:
      'https://hrkohlihospital.com//assets/team/7/main/1686606203_afee507bbc9462603f2a.webp',
    bio: 'Dr. Prabhakar Bhaukhandi is a senior anaesthetist based in Dehradun. He completed both his MBBS and MD in Anaesthesiology from SNMC, Agra, and brings extensive experience across orthopaedic, obstetric, and emergency surgeries.',
    expertise: [
      'General anaesthesia',
      'Regional / spinal anaesthesia',
      'Critical care',
      'Pain management',
      'Pre-operative assessment',
      'Paediatric anaesthesia',
    ],
    schedule: [
      { day: 'Mon – Sat', hours: 'On surgical schedule' },
      { day: 'Sunday', hours: 'On-call' },
    ],
    timeline: [
      { year: '1998', milestone: 'MBBS, SNMC Agra' },
      { year: '2002', milestone: 'MD Anaesthesiology' },
      { year: '2010', milestone: 'Lead anaesthetist – complex orthopaedic surgery' },
    ],
    languages: ['English', 'Hindi'],
  },
];

export type Department = {
  slug: string;
  name: string;
  short: string;
  icon: string; // lucide icon name
  description: string;
  treatments: string[];
  technology: string[];
  doctors: string[]; // doctor slugs
  faqs: { q: string; a: string }[];
  accent: string; // tailwind gradient
};

export const DEPARTMENTS: Department[] = [
  {
    slug: 'orthopaedics',
    name: 'Orthopaedics',
    short: 'Bones, joints, spine & sports medicine',
    icon: 'Bone',
    description:
      'Our orthopaedics department is the heart of HR Kohli Memorial Hospital — combining decades of surgical expertise with modern arthroscopic, joint replacement and trauma care. From routine fractures to complex spine procedures, our team delivers evidence-based, outcome-driven treatment.',
    treatments: [
      'Total knee & hip replacement',
      'Arthroscopic ACL reconstruction',
      'Rotator cuff repair',
      'Endoscopic spine surgery',
      'Trauma & fracture management',
      'Sports injury rehabilitation',
    ],
    technology: [
      'Digital fluoroscopy C-arm',
      'Modern arthroscopy suite',
      'Computer-assisted navigation',
      'On-site physiotherapy unit',
    ],
    doctors: ['dr-harish-kohli', 'dr-tushar-kohli'],
    faqs: [
      {
        q: 'How long is recovery after knee replacement?',
        a: 'Most patients walk with support within 24 hours and resume normal activities in 6–8 weeks with structured physiotherapy.',
      },
      {
        q: 'Do you treat sports injuries arthroscopically?',
        a: 'Yes, our team specialises in arthroscopic ACL, meniscus and rotator cuff procedures with minimal downtime.',
      },
    ],
    accent: 'from-brand-600 to-cyan-500',
  },
  {
    slug: 'obstetrics-gynaecology',
    name: 'Obstetrics & Gynaecology',
    short: 'Comprehensive women’s health & maternity care',
    icon: 'Baby',
    description:
      'A trusted choice for women’s health in Dehradun for over three decades. We provide antenatal care, painless delivery, laparoscopic gynaecological surgery and a calm, supportive environment from the first scan to discharge.',
    treatments: [
      'Antenatal & postnatal care',
      'Normal & painless delivery',
      'C-section delivery',
      'Laparoscopic gynaec surgery',
      'Infertility evaluation',
      'Menopause & PCOS management',
    ],
    technology: [
      'Dedicated labour suite',
      'On-site neonatal support',
      '4D ultrasound (panel)',
      'Modern operating theatres',
    ],
    doctors: ['dr-vinita-kohli', 'dr-surabhi-agrawal-kohli'],
    faqs: [
      {
        q: 'Do you offer painless delivery?',
        a: 'Yes — epidural-assisted painless delivery is available with our dedicated anaesthesia team on standby.',
      },
      {
        q: 'Can I book a routine antenatal package?',
        a: 'Absolutely. Our antenatal packages cover scans, consultations, lab work and delivery planning.',
      },
    ],
    accent: 'from-pink-500 to-rose-400',
  },
  {
    slug: 'dentistry',
    name: 'Dentistry',
    short: 'Preventive, restorative & cosmetic dentistry',
    icon: 'Smile',
    description:
      'A modern dental wing offering preventive, restorative and aesthetic dental treatment in a relaxed setting — backed by a strict sterilisation and infection-control protocol.',
    treatments: [
      'Routine cleaning & scaling',
      'Tooth-coloured fillings',
      'Root canal therapy',
      'Crowns & bridges',
      'Dental implants',
      'Smile design & whitening',
    ],
    technology: [
      'Digital intra-oral imaging',
      'Apex locators',
      'Single-visit RCT',
      'Class-B autoclave sterilisation',
    ],
    doctors: ['dr-kanika-kohli-khetan'],
    faqs: [
      {
        q: 'Are root canals painful?',
        a: 'With modern anaesthesia and rotary instrumentation, most root canals are completed in a single comfortable visit.',
      },
      {
        q: 'How long do dental implants last?',
        a: 'With good oral hygiene and follow-up, implants typically last 15+ years.',
      },
    ],
    accent: 'from-sky-500 to-cyan-400',
  },
  {
    slug: 'general-medicine',
    name: 'General Medicine',
    short: 'Adult medicine, preventive care & chronic disease',
    icon: 'Stethoscope',
    description:
      'Comprehensive adult medicine — from routine consultations and preventive health checks to long-term management of chronic conditions like diabetes, hypertension and thyroid disorders.',
    treatments: [
      'Preventive health checks',
      'Diabetes & hypertension care',
      'Thyroid & hormonal disorders',
      'Respiratory infections',
      'Gastrointestinal evaluation',
      'Geriatric care',
    ],
    technology: [
      'Integrated pathology lab',
      'Digital ECG',
      'On-site pharmacy',
      'Cardiac evaluation referral',
    ],
    doctors: ['dr-harish-kohli'],
    faqs: [
      {
        q: 'Do you offer health-check packages?',
        a: 'Yes, we offer Basic, Comprehensive and Executive packages with bundled investigations and consultations.',
      },
      {
        q: 'Can I get a same-day consultation?',
        a: 'Walk-ins are welcome during OPD hours, or you can book an online slot for a guaranteed time.',
      },
    ],
    accent: 'from-emerald-500 to-teal-400',
  },
  {
    slug: 'diagnostics-pathology',
    name: 'Diagnostics & Pathology',
    short: 'Lab tests, imaging & radiology support',
    icon: 'FlaskConical',
    description:
      'On-site pathology and diagnostic services partnered with Khetan Path Lab — delivering accurate, fast and quality-assured results for both inpatients and outpatients.',
    treatments: [
      'Complete blood profile',
      'Biochemistry & hormones',
      'Histopathology',
      'Cytology & FNAC',
      'Microbiology & culture',
      'Radiology (panel)',
    ],
    technology: [
      'Fully automated analysers',
      'NABL-style quality protocols',
      'Same-day reporting',
      'Digital reports via WhatsApp',
    ],
    doctors: ['dr-harsh-khetan'],
    faqs: [
      {
        q: 'Can I collect a report online?',
        a: 'Yes — digital reports are delivered via email and WhatsApp on the same day for most routine tests.',
      },
      {
        q: 'Do you support home sample collection?',
        a: 'Home collection is available in selected Dehradun areas — please call to confirm slots.',
      },
    ],
    accent: 'from-violet-500 to-fuchsia-400',
  },
  {
    slug: 'anaesthesia-critical-care',
    name: 'Anaesthesia & Critical Care',
    short: 'Safe anaesthesia for surgery & critical patients',
    icon: 'Activity',
    description:
      'Our anaesthesia team supports every surgical specialty in the hospital with rigorous pre-operative assessment, multimodal pain management and post-operative recovery protocols designed for safety and comfort.',
    treatments: [
      'General anaesthesia',
      'Regional & spinal anaesthesia',
      'Painless delivery (epidural)',
      'Pre-anaesthetic checkup',
      'Post-op pain management',
      'High-dependency monitoring',
    ],
    technology: [
      'Modern anaesthesia workstations',
      'Multi-parameter monitoring',
      'Difficult airway kit',
      'Patient-warming systems',
    ],
    doctors: ['dr-prabhakar-bahukhandi'],
    faqs: [
      {
        q: 'Is anaesthesia safe?',
        a: 'When delivered by a trained anaesthetist with full monitoring, anaesthesia is extremely safe. We pre-assess every patient before surgery.',
      },
      {
        q: 'Can I have a painless delivery here?',
        a: 'Yes — our team offers epidural-based painless delivery for eligible patients.',
      },
    ],
    accent: 'from-orange-500 to-amber-400',
  },
  {
    slug: 'emergency-care',
    name: 'Emergency Care',
    short: '24 × 7 emergency response & trauma triage',
    icon: 'Siren',
    description:
      'Round-the-clock emergency services for trauma, fractures, obstetric emergencies and acute medical conditions — with on-call orthopaedic, gynaecology and anaesthesia teams.',
    treatments: [
      'Trauma & fracture stabilisation',
      'Acute pain management',
      'Obstetric emergencies',
      'Wound & soft-tissue care',
      'IV therapy & resuscitation',
      'Referral & transfer support',
    ],
    technology: [
      'Dedicated emergency entrance',
      'Stretcher & wheelchair access',
      'On-call surgical team',
      'Crash cart & defibrillator',
    ],
    doctors: ['dr-tushar-kohli', 'dr-prabhakar-bahukhandi'],
    faqs: [
      {
        q: 'Do I need to call before coming?',
        a: 'Walk-ins are welcome 24×7 — but a quick call ahead helps us prepare the team for serious cases.',
      },
      {
        q: 'Do you handle road-traffic trauma?',
        a: 'Yes, we routinely manage RTA fractures and trauma with on-site orthopaedic and anaesthesia support.',
      },
    ],
    accent: 'from-crimson-600 to-crimson-400',
  },
  {
    slug: 'icu-inpatient',
    name: 'ICU & Inpatient Care',
    short: 'Comfortable rooms, attentive nursing, 24×7 cover',
    icon: 'BedDouble',
    description:
      'A clean, calm inpatient experience with multiple room categories, attentive nursing and continuous monitoring — designed to support recovery for both surgical and medical admissions.',
    treatments: [
      'Post-operative recovery',
      'Continuous nursing care',
      'IV therapy & medication',
      'Pain management',
      'Physiotherapy support',
      'Dietary support',
    ],
    technology: [
      'Private & semi-private rooms',
      'Central oxygen & suction',
      'Multi-parameter monitors',
      'Attendant facility',
    ],
    doctors: ['dr-harish-kohli', 'dr-tushar-kohli', 'dr-prabhakar-bahukhandi'],
    faqs: [
      {
        q: 'What room categories are available?',
        a: 'We offer standard, deluxe and private rooms — please ask reception or call our helpline for current rates.',
      },
      {
        q: 'Are insurance & TPA admissions supported?',
        a: 'Yes, we are empanelled with 15+ insurance, TPA and government health schemes.',
      },
    ],
    accent: 'from-indigo-500 to-blue-400',
  },
  {
    slug: 'surgery',
    name: 'Surgery & Operation Theatres',
    short: 'Modern, fully-equipped operating suites',
    icon: 'Scissors',
    description:
      'Modular operation theatres designed for orthopaedic, gynaecological and minor surgical procedures — with strict sterilisation protocols and dedicated recovery support.',
    treatments: [
      'Joint replacement',
      'Arthroscopic surgery',
      'C-section delivery',
      'Laparoscopic gynaec surgery',
      'Fracture fixation',
      'Minor day-care procedures',
    ],
    technology: [
      'HEPA-filtered OT environment',
      'Modern OT lights & tables',
      'C-arm imaging',
      'Recovery & step-down beds',
    ],
    doctors: ['dr-harish-kohli', 'dr-tushar-kohli', 'dr-vinita-kohli'],
    faqs: [
      {
        q: 'Is the OT environment sterile?',
        a: 'Yes — we follow strict infection-control protocols with daily fumigation and routine swab audits.',
      },
      {
        q: 'Can family stay during the procedure?',
        a: 'Family can wait in our dedicated waiting lounge — the surgical team will brief you immediately after.',
      },
    ],
    accent: 'from-cyan-600 to-teal-500',
  },
  {
    slug: 'physiotherapy-rehab',
    name: 'Physiotherapy & Rehabilitation',
    short: 'Post-surgical rehab, sports recovery & pain relief',
    icon: 'PersonStanding',
    description:
      'Structured physiotherapy and rehabilitation for post-surgical recovery, sports injuries, back pain and chronic musculoskeletal conditions — guided by experienced therapists.',
    treatments: [
      'Post-operative rehabilitation',
      'Sports injury rehab',
      'Back & neck pain therapy',
      'Joint mobility programmes',
      'Electrotherapy',
      'Geriatric rehab',
    ],
    technology: [
      'Modern exercise equipment',
      'Electrotherapy units',
      'Manual therapy techniques',
      'Personalised exercise programmes',
    ],
    doctors: ['dr-harish-kohli', 'dr-tushar-kohli'],
    faqs: [
      {
        q: 'How long is a typical session?',
        a: 'A session is usually 30–45 minutes, scheduled across multiple visits depending on your goals.',
      },
      {
        q: 'Do you treat sports injuries?',
        a: 'Yes — our orthopaedic + physiotherapy team works together for full sports recovery.',
      },
    ],
    accent: 'from-lime-500 to-emerald-400',
  },
];

export const INSURANCE_PANELS = [
  { name: 'Paramount TPA', logo: 'https://hrkohlihospital.com/assets/img/panel/paramount.webp' },
  { name: 'ECHS', logo: 'https://hrkohlihospital.com/assets/img/panel/1730899377_8c1bc5c1164fa0537a70.jpg' },
  { name: 'BRIDCUL', logo: 'https://hrkohlihospital.com/assets/img/panel/1736833105_c04ebf23f4cc14f561e0.jpg' },
  { name: 'Reliance General Insurance', logo: 'https://hrkohlihospital.com/assets/img/panel/1707233599_29cd9b95e224221ccd2b.png' },
  { name: 'Link TPA', logo: 'https://hrkohlihospital.com/assets/img/panel/1736832814_525a5c8ed3f4866863cf.png' },
  { name: 'Vidal Health TPA', logo: 'https://hrkohlihospital.com/assets/img/panel/1707289207_b8e3a9a44e9562a994fa.jpg' },
  { name: 'Navi General', logo: 'https://hrkohlihospital.com/assets/img/panel/1707235309_6ca357388f138d06a32d.png' },
  { name: 'Chola MS', logo: 'https://hrkohlihospital.com/assets/img/panel/1707235143_8201cde538595c470cc6.png' },
  { name: 'ONGC', logo: 'https://hrkohlihospital.com/assets/img/panel/1707232045_c6d1bcd6eae75c912771.jpeg' },
  { name: 'MediAssist TPA', logo: 'https://hrkohlihospital.com/assets/img/panel/1707235821_70db41f7ab1b588d028f.png' },
  { name: 'Aditya Birla', logo: 'https://hrkohlihospital.com/assets/img/panel/adityabirla.webp' },
  { name: 'SBI General', logo: 'https://hrkohlihospital.com/assets/img/panel/1707235100_98a66182f5a9d23672be.png' },
  { name: 'UnitedHealthcare Parekh', logo: 'https://hrkohlihospital.com/assets/img/panel/1707234423_bd80fa563342465565f3.png' },
  { name: 'Universal Sompo', logo: 'https://hrkohlihospital.com/assets/img/panel/1707235418_7dad6d3fa14b305655cd.png' },
];

export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  cover: string;
  author: string;
  readTime: string;
  date: string;
  body: string[];
};

export const ARTICLES: Article[] = [
  {
    slug: 'total-knee-replacement-in-dehradun',
    title: 'Total Knee Replacement in Dehradun: a complete patient guide',
    category: 'Orthopaedics',
    excerpt:
      'Everything you need to know about TKR — who needs it, how it’s done, recovery expectations and what makes outcomes excellent.',
    cover:
      'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1600&q=80&auto=format&fit=crop',
    author: 'Dr. Harish Kohli',
    readTime: '7 min',
    date: 'Apr 12, 2026',
    body: [
      'Knee replacement surgery — formally known as total knee arthroplasty (TKA) — is one of the most successful operations in modern orthopaedics. It is recommended when severe arthritis or joint damage limits daily activity and conservative care no longer helps.',
      'At HR Kohli Memorial Hospital, our team has performed knee replacements for patients across Uttarakhand for over two decades. Modern implant systems, careful pre-operative planning and a structured rehabilitation protocol mean most patients are walking with support within 24 hours.',
      'Recovery is staged: the first six weeks focus on mobility, the next six on strength and confidence, and by month four most patients return to comfortable daily life. Our physiotherapy team monitors progress at each step.',
      'Choosing a hospital is about more than just the surgery — it is about the team, the sterile environment, the anaesthesia protocols and the rehabilitation programme. We believe in setting realistic expectations and delivering steadily on them.',
    ],
  },
  {
    slug: 'meniscus-and-its-tears',
    title: 'Meniscus tears: causes, symptoms & treatment options',
    category: 'Sports Medicine',
    excerpt:
      'Twisting injuries can damage the meniscus — the shock-absorbers of the knee. Here’s how we diagnose and treat them.',
    cover:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1600&q=80&auto=format&fit=crop',
    author: 'Dr. Tushar Kohli',
    readTime: '5 min',
    date: 'Mar 28, 2026',
    body: [
      'The meniscus is a C-shaped piece of cartilage that cushions the knee. A sudden twist — especially in sports — can tear it, leading to pain, swelling and a clicking sensation.',
      'Not every tear needs surgery. Stable, peripheral tears often respond well to physiotherapy, rest and load management. Unstable tears with locking or persistent pain may need arthroscopic repair or partial meniscectomy.',
      'Our team uses modern arthroscopic techniques with same-day discharge for most patients. We always favour repair over removal whenever the tear allows it — preserving the meniscus protects the knee for the long term.',
    ],
  },
  {
    slug: 'anterior-cruciate-ligament-acl-injury-reconstruction-and-recovery-dehradun',
    title: 'ACL injury: reconstruction & recovery, explained',
    category: 'Sports Medicine',
    excerpt:
      'Sports and road injuries often involve the ACL. Here’s what reconstruction looks like and how we get you back to sport.',
    cover:
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=1600&q=80&auto=format&fit=crop',
    author: 'Dr. Tushar Kohli',
    readTime: '6 min',
    date: 'Mar 5, 2026',
    body: [
      'The anterior cruciate ligament (ACL) is a key stabiliser of the knee. A torn ACL typically causes giving-way episodes and limits return to pivoting sports.',
      'ACL reconstruction is performed arthroscopically using a graft from your own hamstring or patellar tendon. The procedure usually takes 60–90 minutes and is followed by a structured rehabilitation programme.',
      'Most patients walk within 1–2 days, jog by month 3 and return to sport between months 6 and 9 — depending on the sport and personal goals.',
    ],
  },
  {
    slug: 'endoscopic-spine-surgery-dehradun',
    title: 'Endoscopic spine surgery: a less-invasive option for back pain',
    category: 'Spine Surgery',
    excerpt:
      'For selected disc and nerve problems, endoscopic spine surgery offers smaller incisions and faster recovery.',
    cover:
      'https://images.unsplash.com/photo-1559757175-08bfdc7d34a8?w=1600&q=80&auto=format&fit=crop',
    author: 'Dr. Tushar Kohli',
    readTime: '6 min',
    date: 'Feb 14, 2026',
    body: [
      'Endoscopic spine surgery is a minimally invasive technique that uses a small camera and specialised instruments to treat disc herniations and selected spinal conditions.',
      'Patients benefit from a smaller incision, less muscle disruption and faster return to daily activities — most go home the same day or the next morning.',
      'Not every back problem needs surgery. We follow a careful, conservative-first pathway and recommend surgery only when clinical and imaging findings clearly support it.',
    ],
  },
  {
    slug: 'rotator-cuff-repair-dehradun',
    title: 'Rotator cuff repair: shoulder pain to full motion',
    category: 'Orthopaedics',
    excerpt:
      'Rotator cuff tears are a common cause of shoulder pain — arthroscopic repair can restore strength and motion.',
    cover:
      'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1600&q=80&auto=format&fit=crop',
    author: 'Dr. Tushar Kohli',
    readTime: '5 min',
    date: 'Jan 30, 2026',
    body: [
      'The rotator cuff is a group of four tendons that surround the shoulder joint. Tears can result from injury, repetitive overhead work or age-related degeneration.',
      'Arthroscopic rotator cuff repair uses small incisions and anchor sutures to reattach the torn tendon. Recovery requires a sling, a graded physiotherapy programme and patience — but most patients regain comfortable, functional motion.',
      'We tailor every shoulder rehabilitation programme to the individual: an athlete’s plan looks different from a homemaker’s, even when the operation is the same.',
    ],
  },
  {
    slug: 'painless-delivery-what-to-expect',
    title: 'Painless delivery: what to expect & is it right for you?',
    category: 'Obstetrics',
    excerpt:
      'Epidural-assisted painless delivery is now widely available. Here’s how it works and what to expect.',
    cover:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80&auto=format&fit=crop',
    author: 'Dr. Surabhi Agrawal Kohli',
    readTime: '5 min',
    date: 'Jan 8, 2026',
    body: [
      'Painless delivery uses epidural anaesthesia to reduce labour pain while keeping the mother fully awake and able to participate in the birth.',
      'It is safe for most pregnancies, but the decision is always personal — we discuss benefits, expectations and alternatives in advance so you can choose what is right for you.',
      'Our anaesthesia team is on standby during labour, working closely with our obstetricians for a smooth, supported experience.',
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Anjali Sharma',
    role: 'Knee replacement patient',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    quote:
      'Dr. Harish Kohli and his team made my knee replacement feel routine. I walked the next day, and three months on I’m back to my morning walks in the hills.',
    rating: 5,
  },
  {
    name: 'Rohit Verma',
    role: 'ACL reconstruction',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    quote:
      'After my football injury I was scared I’d never play again. Dr. Tushar walked me through every step. Eight months on, I’m on the pitch.',
    rating: 5,
  },
  {
    name: 'Priya Negi',
    role: 'Painless delivery',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
    quote:
      'The maternity team was incredibly warm. Painless delivery worked exactly as Dr. Vinita explained. I felt safe and cared for the whole time.',
    rating: 5,
  },
  {
    name: 'Aman Khanna',
    role: 'Dental implants',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    quote:
      'Honest pricing, painless procedure and a smile I am proud of. Dr. Kanika is one of the best dentists I have ever visited in Dehradun.',
    rating: 5,
  },
  {
    name: 'Sunita Rawat',
    role: 'Gynaecology consultation',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
    quote:
      'I appreciated how Dr. Surabhi took time to explain things and never rushed. The hospital feels personal, not corporate.',
    rating: 5,
  },
];

export const STATS = [
  { value: '30+', label: 'Years of Trusted Care' },
  { value: '50,000+', label: 'Patients Treated' },
  { value: '10', label: 'Specialities' },
  { value: '15+', label: 'Insurance & TPA Partners' },
];

export const QUICK_FACTS = [
  { icon: 'BedDouble', title: 'Patient Rooms', subtitle: 'Comfortable room options' },
  { icon: 'Pill', title: 'Dispensary', subtitle: 'In-house medical supplies' },
  { icon: 'Siren', title: '24 × 7 Emergency', subtitle: 'Round-the-clock response' },
  { icon: 'Activity', title: 'Multi-speciality', subtitle: 'One hospital, full care' },
  { icon: 'Microscope', title: 'On-site Diagnostics', subtitle: 'Lab & imaging support' },
  { icon: 'HeartPulse', title: 'World-class Specialists', subtitle: 'Decades of experience' },
];

export const WHY_US = [
  {
    icon: 'ShieldCheck',
    title: 'Three decades of trust',
    body: 'A family-led hospital serving Dehradun since 1995 with consistent, ethical care.',
  },
  {
    icon: 'UserCheck',
    title: 'Experienced specialists',
    body: 'Senior orthopaedic, gynaecology, anaesthesia and dental consultants under one roof.',
  },
  {
    icon: 'Sparkles',
    title: 'Modern infrastructure',
    body: 'Modular OTs, on-site pathology, comfortable inpatient rooms and dedicated emergency cover.',
  },
  {
    icon: 'Wallet',
    title: 'Insurance-friendly',
    body: 'Empanelled with 15+ insurance providers, TPAs and government health schemes.',
  },
  {
    icon: 'MessageCircle',
    title: 'Easy access',
    body: 'WhatsApp consultations, online appointment booking and digital reports.',
  },
  {
    icon: 'HandHeart',
    title: 'Patient-first culture',
    body: 'Clear communication, calm spaces and respectful, attentive nursing care.',
  },
];

export const getDoctor = (slug: string) => DOCTORS.find((d) => d.slug === slug);
export const getDepartment = (slug: string) => DEPARTMENTS.find((d) => d.slug === slug);
export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
export const getDoctorsByDept = (deptSlug: string) => {
  const dept = getDepartment(deptSlug);
  if (!dept) return [];
  return dept.doctors.map((s) => getDoctor(s)).filter(Boolean) as Doctor[];
};
