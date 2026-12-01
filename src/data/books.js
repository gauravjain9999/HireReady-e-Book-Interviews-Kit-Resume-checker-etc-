/* eBooks — SAMPLE content. Replace titles, prices and payment links with your own.
   buyUrl: your Razorpay Payment Page / Instamojo / Gumroad / Lemon Squeezy link.
   Product schema on the eBooks page is generated from this file, so prices stay in sync. */
export const BOOKS = [
  {
    id: 'faang-dsa', title: 'Cracking FAANG DSA', sub: '150 patterns, 400 solved problems', color: 'cv-red',
    price: 499, was: 999, pages: 320, level: 'Intermediate → Advanced', badge: 'Bestseller',
    description: '150 DSA patterns and 400 solved problems for FAANG interviews.',
    points: ['Sliding window, two pointers, graphs, DP — pattern by pattern', 'Java, Python and C++ solutions', 'Company-tagged problem sets'],
    buyUrl: 'https://rzp.io/l/your-payment-link-1',
  },
  {
    id: 'system-design', title: 'System Design Interview Playbook', sub: 'From URL shortener to WhatsApp', color: 'cv-slate',
    price: 599, was: 1199, pages: 280, level: 'SDE-2 and above', badge: 'New',
    description: '25 end-to-end system designs with capacity estimation.',
    points: ['25 end-to-end designs with diagrams', 'Capacity estimation cheat sheets', 'How to drive a 45-minute round'],
    buyUrl: 'https://rzp.io/l/your-payment-link-2',
  },
  {
    id: 'service-based', title: 'Service-Based Placement Kit', sub: 'TCS · Infosys · Wipro · Accenture', color: 'cv-teal',
    price: 249, was: 499, pages: 190, level: 'Freshers', badge: '',
    description: 'Aptitude, coding and HR prep for TCS, Infosys, Wipro, Accenture and Cognizant.',
    points: ['Aptitude, verbal and coding sections', 'Previous-pattern mock papers', 'HR round scripts'],
    buyUrl: 'https://rzp.io/l/your-payment-link-3',
  },
  {
    id: 'behavioural', title: 'Behavioural Rounds, Decoded', sub: 'STAR stories that get offers', color: 'cv-ink',
    price: 299, was: 599, pages: 140, level: 'All levels', badge: '',
    description: 'STAR stories and model answers for behavioural interviews.',
    points: ['40 question types with model answers', 'Amazon Leadership Principles mapped', 'Salary negotiation scripts'],
    buyUrl: 'https://rzp.io/l/your-payment-link-4',
  },
  {
    id: 'resume-guide', title: 'The ATS Resume Handbook', sub: 'Get past the bots, get the call', color: 'cv-sand',
    price: 199, was: 399, pages: 96, level: 'All levels', badge: '',
    description: 'ATS-safe templates, bullet formulas and keyword mapping.',
    points: ['10 ATS-safe templates', 'Bullet formulas with metrics', 'Keyword mapping worksheet'],
    buyUrl: 'https://rzp.io/l/your-payment-link-5',
  },
  {
    id: 'bundle', title: 'Complete Interview Bundle', sub: 'All 5 eBooks + future updates', color: 'cv-plum',
    price: 1299, was: 3695, pages: 1026, level: 'Everything', badge: 'Best value', isBundle: true,
    description: 'All five HireReady eBooks with lifetime updates.',
    points: ['Every eBook above', 'Free lifetime updates', 'Priority email support'],
    buyUrl: 'https://rzp.io/l/your-payment-link-bundle',
  },
]
