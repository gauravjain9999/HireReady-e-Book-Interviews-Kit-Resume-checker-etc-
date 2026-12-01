/* Company categories and companies. cat: faang | product | service | startup */
export const CATEGORIES = {
  faang: { label: 'FAANG', blurb: 'Google, Amazon, Meta, Apple, Netflix — high-bar DSA, design and behavioural rounds.', card: 'Google, Amazon, Meta, Apple, Netflix: DSA, system design and leadership rounds.' },
  product: { label: 'Product-based', blurb: 'Microsoft, Atlassian, Adobe, Flipkart, Uber — machine coding and design depth.', card: 'Microsoft, Atlassian, Adobe, Flipkart, Uber: machine coding and LLD.' },
  service: { label: 'Service-based', blurb: 'TCS, Infosys, Wipro, Accenture, Cognizant — aptitude, fundamentals and HR.', card: 'TCS, Infosys, Wipro, Accenture, Cognizant: aptitude, CS basics, HR.' },
  startup: { label: 'Startups', blurb: 'Razorpay, Zepto, CRED, Swiggy — ownership, speed and practical coding.', card: 'Razorpay, Zepto, CRED, Swiggy: practical coding and ownership.' },
}

export const COMPANIES = [
  { id: 'google', name: 'Google', cat: 'faang', rounds: 'Online assessment → 2–3 DSA rounds → Googliness' },
  { id: 'amazon', name: 'Amazon', cat: 'faang', rounds: 'OA → 3–4 rounds with Leadership Principles in each' },
  { id: 'meta', name: 'Meta', cat: 'faang', rounds: 'Phone screen → 2 coding → system design → behavioural' },
  { id: 'apple', name: 'Apple', cat: 'faang', rounds: 'Recruiter call → team-specific technical rounds' },
  { id: 'netflix', name: 'Netflix', cat: 'faang', rounds: 'Senior-heavy; deep design and culture-memo discussion' },
  { id: 'microsoft', name: 'Microsoft', cat: 'product', rounds: 'OA → 3–4 coding/design rounds → AA round' },
  { id: 'atlassian', name: 'Atlassian', cat: 'product', rounds: 'Code design → DSA → system design → values' },
  { id: 'adobe', name: 'Adobe', cat: 'product', rounds: 'Aptitude + coding test → 3 technical → HR' },
  { id: 'flipkart', name: 'Flipkart', cat: 'product', rounds: 'Machine coding → PSDS → design → hiring manager' },
  { id: 'uber', name: 'Uber', cat: 'product', rounds: 'OA → DSA → LLD/HLD → collaboration' },
  { id: 'tcs', name: 'TCS', cat: 'service', rounds: 'NQT (aptitude + coding) → technical → MR → HR' },
  { id: 'infosys', name: 'Infosys', cat: 'service', rounds: 'Online test → technical + HR interview' },
  { id: 'wipro', name: 'Wipro', cat: 'service', rounds: 'NLTH assessment → technical → HR' },
  { id: 'accenture', name: 'Accenture', cat: 'service', rounds: 'Cognitive + technical test → coding → communication → HR' },
  { id: 'cognizant', name: 'Cognizant', cat: 'service', rounds: 'GenC aptitude → technical → HR' },
  { id: 'razorpay', name: 'Razorpay', cat: 'startup', rounds: 'Machine coding → DSA → design → culture' },
  { id: 'zepto', name: 'Zepto', cat: 'startup', rounds: 'DSA → LLD → HLD → founder/HM round' },
  { id: 'cred', name: 'CRED', cat: 'startup', rounds: 'Take-home or machine coding → design → culture' },
  { id: 'swiggy', name: 'Swiggy', cat: 'startup', rounds: 'OA → DSA → LLD → HLD → HM' },
]

export const companyById = id => COMPANIES.find(c => c.id === id)
