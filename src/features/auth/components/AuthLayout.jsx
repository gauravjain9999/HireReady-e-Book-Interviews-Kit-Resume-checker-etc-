import { NavLink } from 'react-router-dom'
import BookCover from '../../../components/books/BookCover'
import { DEMO_MODE } from '../../../services/authService'

const PERKS = [
  ['Your eBook library', "Re-download every eBook you've bought, including future editions."],
  ['Saved resumes', 'Keep several ATS-ready versions, one for each job you apply to.'],
  ['Practice tracker', 'Mark questions as done and see your progress by company.'],
]

/* Shared shell for /login, /signup and /forgot-password. */
export default function AuthLayout({ children, tabs = true }) {
  return (
    <main id="main" className="auth">
      <section className="auth-form">
        <div className="auth-box">
          {tabs && (
            <nav className="tabs" aria-label="Account">
              <NavLink to="/login" replace>Log in</NavLink>
              <NavLink to="/signup" replace>Create account</NavLink>
            </nav>
          )}
          {children}
          {DEMO_MODE && (
            <p className="msg info small" style={{ marginTop: 20 }}>
              Demo mode: accounts are simulated in this browser. Connect a real provider in src/services/authService.js before going live.
            </p>
          )}
          <p className="secure small muted">Secured with encrypted connections. We never share your email.</p>
        </div>
      </section>

      <aside className="auth-side" aria-label="What you get with an account">
        <div className="side-in">
          <h2>One account for your whole interview prep</h2>
          <ul className="perks">
            {PERKS.map(([h, p]) => (
              <li key={h}><strong>{h}</strong><span>{p}</span></li>
            ))}
          </ul>
          <div className="side-books" aria-hidden="true">
            <BookCover decorative color="cv-slate" title="System Design Playbook" sub="25 designs" />
            <BookCover decorative color="cv-ink" title="Cracking FAANG DSA" sub="150 patterns" />
            <BookCover decorative color="cv-sand" title="ATS Resume Handbook" sub="10 templates" />
          </div>
        </div>
      </aside>
    </main>
  )
}
