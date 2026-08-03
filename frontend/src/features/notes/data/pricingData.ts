export interface PricingBundle {
  id: string;
  title: string;
  subtitle: string;
  yearCategory: '1st-year' | '2nd-year' | '3rd-year' | '4th-year' | 'all-access';
  price: number;
  originalPrice: number;
  badgeText?: string;
  badgeBgColor?: string;
  popular?: boolean;
  subjectsCount: number;
  features: string[];
  includedSubjects: string[];
  telegramMessage: string;
  colorAccent: string; // hex border/accent
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'delivery' | 'syllabus' | 'payment' | 'sample';
}

export const PRICING_BUNDLES: PricingBundle[] = [
  {
    id: 'bundle-2nd-year-cse',
    title: '2nd Year CSE Complete Bundle (Sem 3 & 4)',
    subtitle: 'Semesters 3 & 4 Core Computer Science & Systems Subjects',
    yearCategory: '2nd-year',
    price: 199,
    originalPrice: 350,
    badgeText: 'MOST POPULAR',
    badgeBgColor: '#FF5734',
    popular: true,
    subjectsCount: 9,
    features: [
      'Full Units 1 to 5 Handwritten Notes for all Sem 3 & Sem 4 Subjects',
      'RGPV 10-Year Solved PYQs (2014-2024)',
      'Clean hand-drawn diagrams & memory tricks',
      'Free Unit 1 instant PDF preview on site',
      'Instant delivery via Telegram within 2 minutes',
      'Direct 1-on-1 exam doubt assistance from creator'
    ],
    includedSubjects: [
      'CS-305: OOPs (Java/C++)',
      'CS-303: Data Structure',
      'CS-304: Digital System',
      'CS-302: Discrete Structure',
      'BT-401: Mathematics-3',
      'CS-402: ADA',
      'CS-406: Software Engg',
      'CS-405: COA',
      'CS-403: Operating System'
    ],
    telegramMessage: 'Hi! I want to buy the 2nd Year CSE Complete Bundle (Sem 3 & 4) for ₹199. Please share payment details.',
    colorAccent: '#FF5734'
  },
  {
    id: 'bundle-3rd-year-cse',
    title: '3rd Year CSE Advanced Bundle (Sem 5 & 6)',
    subtitle: 'Semesters 5 & 6 Advanced CSE & Electives Subjects',
    yearCategory: '3rd-year',
    price: 199,
    originalPrice: 350,
    badgeText: 'BEST VALUE',
    badgeBgColor: '#BE94F5',
    subjectsCount: 9,
    features: [
      'Full Units 1 to 5 Handwritten Notes for Sem 5 & 6 Subjects',
      'RGPV PYQ Solved Papers with step-by-step proofs',
      'TOC state transition diagrams & Compiler parsing trees',
      'High-yield exam topic highlights & marks weightage',
      'Instant PDF download link sent on Telegram'
    ],
    includedSubjects: [
      'CS-501: Theory of Computation (TOC)',
      'CS-502: DBMS',
      'CS-503: Cyber Security',
      'CS-504: Data Analytics',
      'CS-505: Pattern Recognition',
      'CS-601: Machine Learning',
      'CS-602: Computer Network',
      'CS-603: Compiler Design',
      'CS-604: Project Management'
    ],
    telegramMessage: 'Hi! I want to buy the 3rd Year CSE Advanced Bundle (Sem 5 & 6) for ₹199. Please share payment details.',
    colorAccent: '#BE94F5'
  },
  {
    id: 'bundle-1st-year-foundation',
    title: '1st Year Engineering Foundation (Sem 1 & 2)',
    subtitle: 'Group A & Group B All Branch Foundation Subjects',
    yearCategory: '1st-year',
    price: 149,
    originalPrice: 280,
    badgeText: 'FRESHER FAVOURITE',
    badgeBgColor: '#FCCC42',
    subjectsCount: 5,
    features: [
      'Mathematics-I & Mathematics-II step-by-step solved problems',
      'Basic Computer Engineering (BT-104) complete handwritten notes',
      'Basic Electrical & Electronics (BT-105) formula sheets',
      'Physics / Chemistry conceptual mind maps',
      'Instant Telegram delivery'
    ],
    includedSubjects: [
      'BT-101: Mathematics-I',
      'BT-102: Mathematics-II',
      'BT-104: Basic Computer Engineering',
      'BT-105: Basic Electrical & Electronics',
      'BT-201: Basic Mechanical Engineering'
    ],
    telegramMessage: 'Hi! I want to buy the 1st Year Engineering Foundation Bundle (Sem 1 & 2) for ₹149. Please share payment details.',
    colorAccent: '#FCCC42'
  },
  {
    id: 'bundle-all-access-pass',
    title: 'Full B.Tech CSE All-Access Pass (Sem 1 to 6+)',
    subtitle: 'Complete RGPV CSE Library — Every Single Subject Note + PYQs Forever',
    yearCategory: 'all-access',
    price: 499,
    originalPrice: 1200,
    badgeText: 'ULTIMATE BUNDLE',
    badgeBgColor: '#151313',
    subjectsCount: 20,
    features: [
      'Complete access to all 20+ B.Tech CSE Subject Notes (Sem 1 to 6+)',
      'All 10-Year Solved PYQ Question Papers & Solution Key PDFs',
      'Free lifetime updates for future syllabus revisions',
      'Priority 1-on-1 Telegram support from creator @MahiGoyal-r7y',
      'Bonus: Gate & Semester Revision Cheat Sheets'
    ],
    includedSubjects: [
      'All 1st Year Foundation Subjects (BT-101 to BT-201)',
      'All 2nd Year Core CSE Subjects (OOPs, DS, Digital, Discrete, Maths-3, ADA, SE, COA, OS)',
      'All 3rd Year Advanced CSE Subjects (TOC, DBMS, Cyber, Analytics, ML, CN, Compiler, PM)',
      'All Upcoming Electives & Cloud/ML Notes'
    ],
    telegramMessage: 'Hi! I want to buy the Full 4-Year B.Tech CSE All-Access Pass for ₹499. Please share payment details.',
    colorAccent: '#FF5734'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Are these notes strictly designed for the RGPV B.Tech CSE syllabus?',
    answer: 'Yes, 100%! Every single note in our catalog is meticulously organized according to the official RGPV B.Tech Computer Science & Engineering syllabus (Units 1 through 5). Topic headings, proofs, algorithms, and diagrams follow RGPV grading standards.',
    category: 'syllabus'
  },
  {
    id: 'faq-2',
    question: 'How do I receive the full notes after purchasing on Telegram?',
    answer: 'Once you click the "Buy via Telegram" button, you will be redirected to @mahigoyal0610 on Telegram. After confirming your payment (via UPI / QR code), you will receive the high-resolution, DRM-free PDF files directly in your chat within 2 minutes.',
    category: 'delivery'
  },
  {
    id: 'faq-3',
    question: 'Can I view a sample before purchasing full subject notes?',
    answer: 'Absolutely! Every subject has a FREE Unit 1 PDF preview available right on this website. You can click "Free Unit 1 Preview" on any card to read the handwritten notebook canvas before deciding to buy the full bundle.',
    category: 'sample'
  },
  {
    id: 'faq-4',
    question: 'Are Previous Year Questions (PYQs) included in the notes?',
    answer: 'Yes! RGPV exam papers repeat questions heavily. Our notes feature highlighted "RGPV PYQ Alert" boxes with exact question solved answers (2014–2024 papers) integrated directly into the relevant unit topics.',
    category: 'syllabus'
  },
  {
    id: 'faq-5',
    question: 'Can I print these notes or read them on tablet/laptop?',
    answer: 'Yes. All PDFs are generated in high-resolution A4 vector format with crisp dark handwriting and clear diagrams. You can view them seamlessly on your phone, iPad/tablet, laptop, or print them at a local xerox shop.',
    category: 'delivery'
  }
];
