import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Seo from '../components/common/Seo'
import { logout, selectUser } from '../store/slices/authSlice'
import { selectPractised } from '../store/slices/questionsSlice'
import { CATEGORIES, COMPANIES } from '../data/companies'
import { QUESTIONS } from '../data/questions'

const catOf = Object.fromEntries(COMPANIES.map(c => [c.id, c.cat]))

export default function Account() {
  const user = useSelector(selectUser)
  const practised = useSelector(selectPractised)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const progress = Object.entries(CATEGORIES).map(([k, c]) => {
    const qs = QUESTIONS.filter(q => catOf[q.co] === k)
    const done = qs.filter(q => practised.includes(q.id)).length
    return { k, label: c.label, done, total: qs.length, pct: qs.length ? Math.round((done / qs.length) * 100) : 0 }
  })

  return (
    <main id="main">
      <Seo title="My account" description="Your HireReady library and practice progress." path="/account" noindex />
      <section className="band">
        <div className="wrap">
          <h1>Hi, {user.name}</h1>
          <p className="lede">{user.email}</p>

          <div className="grid g3" style={{ marginTop: 28 }}>
            <div className="card">
              <h2 style={{ fontSize: 22 }}>Practice progress</h2>
              {progress.map(p => (
                <div key={p.k} style={{ marginBottom: 14 }}>
                  <div className="row small" style={{ justifyContent: 'space-between' }}>
                    <Link to={`/interview-questions/${p.k}`}>{p.label}</Link>
                    <span className="muted">{p.done}/{p.total}</span>
                  </div>
                  <div className="meter" role="progressbar" aria-label={`${p.label} progress`} aria-valuenow={p.pct} aria-valuemin={0} aria-valuemax={100}>
                    <i style={{ width: p.pct + '%', background: 'var(--ok)' }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="card">
              <h2 style={{ fontSize: 22 }}>My eBooks</h2>
              <p className="muted small">Purchased eBooks will appear here once payments are connected to your backend (e.g. a Razorpay webhook that records orders).</p>
              <Link className="btn line sm" to="/ebooks">Browse eBooks</Link>
            </div>
            <div className="card">
              <h2 style={{ fontSize: 22 }}>Resume</h2>
              <p className="muted small">Your latest resume draft is saved in this browser.</p>
              <Link className="btn line sm" to="/resume-builder">Open resume builder</Link>
            </div>
          </div>

          <button
            className="btn line"
            type="button"
            style={{ marginTop: 28 }}
            onClick={async () => {
              await dispatch(logout())
              navigate('/')
            }}
          >
            Log out
          </button>
        </div>
      </section>
    </main>
  )
}
