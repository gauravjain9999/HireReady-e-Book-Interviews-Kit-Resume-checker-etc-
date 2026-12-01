import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useSearchParams } from 'react-router-dom'
import Seo from '../components/common/Seo'
import { breadcrumbSchema } from '../utils/schema'
import Breadcrumbs from '../components/common/Breadcrumbs'
import CtaBand from '../components/layout/CtaBand'
import CategoryChips from '../features/questions/components/CategoryChips'
import CompanyGrid from '../features/questions/components/CompanyGrid'
import QuestionFilters from '../features/questions/components/QuestionFilters'
import QuestionList from '../features/questions/components/QuestionList'
import { CATEGORIES, companyById } from '../data/companies'
import { selectVisibleQuestions, setFilter } from '../store/slices/questionsSlice'
import { absoluteUrl } from '../config/site'
import NotFound from './NotFound'

const BASE = '/interview-questions'
const NONE = []

/* /interview-questions           → all
   /interview-questions/faang     → category page
   /interview-questions/google    → company page (own title, description and schema) */
function resolveScope(slug) {
  if (!slug) return { cat: 'all', co: '' }
  if (CATEGORIES[slug]) return { cat: slug, co: '' }
  const company = companyById(slug)
  return company ? { cat: company.cat, co: company.id, company } : null
}

function seoFor(scope, slug) {
  if (scope.company) {
    const n = scope.company.name
    return {
      title: `${n} Interview Questions & Process — DSA, Design, HR`,
      description: `Frequently asked ${n} interview questions with answer approaches, plus the ${n} interview process: ${scope.company.rounds}.`,
      h1: `${n} interview questions`,
      crumb: [`${n}`, `${BASE}/${slug}`],
    }
  }
  if (scope.cat !== 'all') {
    const c = CATEGORIES[scope.cat]
    return {
      title: `${c.label} Company Interview Questions with Answers`,
      description: `${c.label} interview questions with answer approaches. ${c.blurb}`,
      h1: `${c.label} interview questions`,
      crumb: [c.label, `${BASE}/${slug}`],
    }
  }
  return {
    title: 'Company-wise Interview Questions — FAANG, Product, Service-based & Startups',
    description: 'Company-wise interview questions with answer approaches for Google, Amazon, Meta, Microsoft, Flipkart, TCS, Infosys, Wipro, Accenture, Razorpay, Zepto and more. DSA, system design, LLD, aptitude and HR rounds.',
    h1: 'Company-wise interview questions',
  }
}

export default function InterviewQuestions() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const dispatch = useDispatch()
  const scope = resolveScope(slug)
  const questions = useSelector(s => (scope ? selectVisibleQuestions(s, scope) : NONE))

  /* Support the sitelinks search box: /interview-questions?q=lru */
  const q = params.get('q')
  useEffect(() => {
    if (q) dispatch(setFilter({ key: 'text', value: q }))
  }, [q, dispatch])

  if (!scope) return <NotFound />

  const seo = seoFor(scope, slug)
  const crumbs = [['Home', '/'], ['Interview Questions', BASE], ...(seo.crumb ? [seo.crumb] : [])]
  const path = slug ? `${BASE}/${slug}` : BASE
  const schema = [
    breadcrumbSchema(crumbs),
    { '@type': 'CollectionPage', name: seo.h1, url: absoluteUrl(path), isPartOf: { '@id': absoluteUrl('/#site') } },
  ]

  return (
    <main id="main">
      <Seo title={seo.title} description={seo.description} path={path} jsonLd={schema} />

      <section className="band" style={{ paddingBottom: 16 }}>
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1>{seo.h1}</h1>
          <p className="lede">
            Real round formats and frequently asked questions for FAANG, product-based companies, service-based companies and startups, each with an answer approach you can practise.
          </p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <CategoryChips active={scope.cat} />
          <p className="muted small">{scope.cat === 'all' ? 'Pick a category or company to narrow the list.' : CATEGORIES[scope.cat].blurb}</p>
          <h2 className="small" style={{ font: '600 14px var(--sans)', margin: '0 0 10px' }}>Companies</h2>
          <CompanyGrid cat={scope.cat} co={scope.co} />
          <QuestionFilters count={questions.length} />
          {scope.company && (
            <div className="card" style={{ marginBottom: 20 }}>
              <h3>{scope.company.name} interview process</h3>
              <p className="muted" style={{ margin: 0 }}>{scope.company.rounds}</p>
            </div>
          )}
          <QuestionList questions={questions} />
          <p className="note">Sample questions based on commonly reported interview patterns. Replace them with your own set in src/data/questions.js.</p>
        </div>
      </section>

      <section className="band panel">
        <div className="wrap grid g4">
          <article>
            <h2 style={{ fontSize: 22 }}>FAANG interview questions</h2>
            <p className="small muted">Expect two to four DSA rounds on arrays, graphs and dynamic programming, a system design round for SDE-2 and above, and behavioural rounds. At Amazon these map to the Leadership Principles.</p>
          </article>
          <article>
            <h2 style={{ fontSize: 22 }}>Product-based company questions</h2>
            <p className="small muted">Microsoft, Atlassian, Flipkart and Uber add machine coding and low-level design: clean, extensible, runnable code within 60 to 90 minutes.</p>
          </article>
          <article>
            <h2 style={{ fontSize: 22 }}>Service-based company questions</h2>
            <p className="small muted">TCS NQT, Infosys, Wipro NLTH, Accenture and Cognizant GenC focus on aptitude, verbal ability, basic coding, OOP, DBMS and the HR round.</p>
          </article>
          <article>
            <h2 style={{ fontSize: 22 }}>Startup interview questions</h2>
            <p className="small muted">Razorpay, Zepto, CRED and Swiggy test practical problem solving, system thinking and ownership, often with a founder or hiring-manager conversation.</p>
          </article>
        </div>
      </section>

      <CtaBand title="Want full solutions and 400+ problems?" text="The eBooks cover every pattern with code in Java, Python and C++." to="/ebooks" label="Browse eBooks" />
    </main>
  )
}
