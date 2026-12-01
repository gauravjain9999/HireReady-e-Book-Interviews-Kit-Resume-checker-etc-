import { Link } from 'react-router-dom'
import Seo from '../components/common/Seo'
import { faqSchema } from '../utils/schema'
import Faq from '../components/common/Faq'
import BookCover from '../components/books/BookCover'
import BookGrid from '../components/books/BookGrid'
import CtaBand from '../components/layout/CtaBand'
import { SITE, absoluteUrl } from '../config/site'
import { BOOKS } from '../data/books'
import { CATEGORIES, COMPANIES } from '../data/companies'
import { QUESTIONS } from '../data/questions'
import { HOME_FAQS } from '../data/faqs'

const catOf = Object.fromEntries(COMPANIES.map(c => [c.id, c.cat]))
const countByCat = QUESTIONS.reduce((m, q) => ({ ...m, [catOf[q.co]]: (m[catOf[q.co]] || 0) + 1 }), {})

const ATS_FEATURES = [
  ['Parse', 'Upload PDF or DOCX', 'We read your existing resume and fill every section automatically, right in your browser.'],
  ['Score', 'See your ATS score', 'Checks contact details, standard headings, measurable results, action verbs and length.'],
  ['Match', 'Match the job description', 'Paste a JD to see which keywords you cover and which ones are missing.'],
  ['Export', 'Download a clean resume', 'A single-column, parser-safe layout with standard fonts, exported as PDF or plain text.'],
]

const schema = [
  { '@type': 'Organization', '@id': absoluteUrl('/#org'), name: SITE.name, url: absoluteUrl('/'), logo: absoluteUrl('/logo.png'), sameAs: SITE.social },
  {
    '@type': 'WebSite', '@id': absoluteUrl('/#site'), url: absoluteUrl('/'), name: SITE.name, publisher: { '@id': absoluteUrl('/#org') }, inLanguage: SITE.language,
    potentialAction: { '@type': 'SearchAction', target: absoluteUrl('/interview-questions?q={search_term_string}'), 'query-input': 'required name=search_term_string' },
  },
  faqSchema(HOME_FAQS),
]

export default function Home() {
  return (
    <main id="main">
      <Seo
        title={`${SITE.name} — Interview Questions, eBooks & ATS Resume Builder`}
        description="Crack FAANG, product-based, service-based and startup interviews. Company-wise interview questions, expert interview prep eBooks and a free ATS-friendly resume builder and checker."
        path="/"
        jsonLd={schema}
      />

      <section className="band hero">
        <div className="wrap">
          <div>
            <span className="kicker">Interview prep for Indian tech careers</span>
            <h1>Crack FAANG, product, service-based and startup interviews</h1>
            <p className="lede">
              Company-wise interview questions with approaches, focused eBooks written for real rounds, and a free resume builder that checks your resume against ATS filters.
            </p>
            <div className="row">
              <Link className="btn red" to="/interview-questions">Browse interview questions</Link>
              <Link className="btn line" to="/resume-builder">Check my resume free</Link>
            </div>
            <div className="stats">
              <div><strong>{QUESTIONS.length}</strong>questions</div>
              <div><strong>{COMPANIES.length}</strong>companies</div>
              <div><strong>{Object.keys(CATEGORIES).length}</strong>company tracks</div>
            </div>
          </div>
          <div className="shelf" aria-hidden="true">
            <div className="tag">ATS score<strong>86</strong>Keyword match 78%</div>
            <BookCover decorative className="c1" color="cv-slate" title="System Design Playbook" sub="25 end-to-end designs" />
            <BookCover decorative className="c2" color="cv-red" title="Cracking FAANG DSA" sub="150 patterns" />
            <BookCover decorative className="c3" color="cv-teal" title="Service-Based Placement Kit" sub="TCS · Infosys · Wipro" />
          </div>
        </div>
      </section>

      <section className="band panel" aria-labelledby="tracks">
        <div className="wrap">
          <div className="head">
            <h2 id="tracks">Interview questions by company type</h2>
            <Link to="/interview-questions">See all questions →</Link>
          </div>
          <div className="grid g4">
            {Object.entries(CATEGORIES).map(([k, c]) => (
              <Link key={k} className="card cat" to={`/interview-questions/${k}`}>
                <div className="n">{countByCat[k] || 0}</div>
                <h3>{c.label}</h3>
                <p className="muted small">{c.card}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="books">
        <div className="wrap">
          <div className="head">
            <h2 id="books">Interview prep eBooks</h2>
            <Link to="/ebooks">All eBooks and bundle →</Link>
          </div>
          <BookGrid books={BOOKS.slice(0, 3)} />
        </div>
      </section>

      <section className="band panel" aria-labelledby="ats">
        <div className="wrap">
          <div className="head">
            <h2 id="ats">Free ATS-friendly resume builder</h2>
            <Link to="/resume-builder">Open the tool →</Link>
          </div>
          <div className="feature">
            {ATS_FEATURES.map(([num, h, p]) => (
              <div key={num}>
                <div className="num">{num}</div>
                <h3>{h}</h3>
                <p className="muted small">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="faq">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <h2 id="faq">Frequently asked questions</h2>
          <Faq items={HOME_FAQS} />
        </div>
      </section>

      <CtaBand title="Get the complete interview bundle" text="All five eBooks with free lifetime updates." to="/ebooks#bundle" label="See the bundle" />
    </main>
  )
}
