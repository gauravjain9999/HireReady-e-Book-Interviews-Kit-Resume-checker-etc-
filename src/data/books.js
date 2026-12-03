/* eBooks — SAMPLE content. Replace titles, prices and payment links with your own.
   buyUrl: your Razorpay Payment Page / Instamojo / Gumroad / Lemon Squeezy link.
   Product schema on the eBooks page is generated from this file, so prices stay in sync. */
import faangDsaSamplePdf from '../assets/Cracking-FAANG-DSA-Sample.pdf?url'
import systemDesignSamplePdf from '../assets/System-Design-Interview-Playbook.pdf?url'
import serviceBasedSamplePdf from '../assets/Service-Based-Placement-Kit.pdf?url'
import behaviouralSamplePdf from '../assets/Behavioural-Rounds-Decoded.pdf?url'
import atsResumeSamplePdf from '../assets/The-ATS-Resume-Handbook.pdf?url'
import bundleSamplePdf from '../assets/Complete-Interview-Bundle.pdf?url'

export const BOOKS = [
  {
    id: 'faang-dsa', title: 'Cracking FAANG DSA — Sample', sub: 'Free preview of the full guide', color: 'cv-red',
    price: 0, was: 499, pages: 25, level: 'Intermediate → Advanced', badge: 'Free',
    description: 'Free sample of Cracking FAANG DSA: core patterns and solved problems for FAANG interviews.',
    points: ['Sliding window, two pointers, graphs, DP — pattern by pattern', 'Worked solutions with explanations', 'Read online or download, no sign-up'],
    pdfUrl: faangDsaSamplePdf,
  },
  {
    id: 'system-design', title: 'System Design Interview Playbook — Sample', sub: 'Free preview of the full guide', color: 'cv-slate',
    price: 0, was: 599, pages: 25, level: 'SDE-2 and above', badge: 'Free',
    description: 'Free sample of the System Design Interview Playbook: end-to-end designs and capacity estimation.',
    points: ['End-to-end designs with diagrams', 'Capacity estimation walkthroughs', 'Read online or download, no sign-up'],
    pdfUrl: systemDesignSamplePdf,
  },
  {
    id: 'service-based', title: 'Service-Based Placement Kit — Sample', sub: 'TCS · Infosys · Wipro · Accenture', color: 'cv-teal',
    price: 0, was: 249, pages: 26, level: 'Freshers', badge: 'Free',
    description: 'Free sample of the Service-Based Placement Kit: aptitude, coding and HR prep for TCS, Infosys, Wipro, Accenture and Cognizant.',
    points: ['Aptitude, verbal and coding sections', 'Previous-pattern practice questions', 'Read online or download, no sign-up'],
    pdfUrl: serviceBasedSamplePdf,
  },
  {
    id: 'behavioural', title: 'Behavioural Rounds, Decoded — Sample', sub: 'STAR stories that get offers', color: 'cv-ink',
    price: 0, was: 299, pages: 25, level: 'All levels', badge: 'Free',
    description: 'Free sample of Behavioural Rounds, Decoded: STAR stories and model answers for behavioural interviews.',
    points: ['Common question types with model answers', 'STAR story framework', 'Read online or download, no sign-up'],
    pdfUrl: behaviouralSamplePdf,
  },
  {
    id: 'resume-guide', title: 'The ATS Resume Handbook — Sample', sub: 'Get past the bots, get the call', color: 'cv-sand',
    price: 0, was: 199, pages: 26, level: 'All levels', badge: 'Free',
    description: 'Free sample of The ATS Resume Handbook: ATS-safe formatting, bullet formulas and keyword mapping.',
    points: ['ATS-safe resume formatting', 'Bullet formulas with metrics', 'Read online or download, no sign-up'],
    pdfUrl: atsResumeSamplePdf,
  },
  {
    id: 'bundle', title: 'Complete Interview Bundle — Sample', sub: 'All 5 eBooks in one preview', color: 'cv-plum',
    price: 0, was: 1299, pages: 128, level: 'Everything', badge: 'Free', isBundle: true,
    description: 'Free sample of the Complete Interview Bundle: a preview of all five HireReady eBooks.',
    points: ['Preview of all five eBooks', 'DSA, system design, placement, behavioural and resume prep', 'Read online or download, no sign-up'],
    pdfUrl: bundleSamplePdf,
  },
]
