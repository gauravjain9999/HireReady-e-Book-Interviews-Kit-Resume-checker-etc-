import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { SITE } from '../../config/site'
import { CATEGORIES } from '../../data/companies'
import { selectUser } from '../../store/slices/authSlice'
import Brand from './Brand'

export default function Footer() {
  const user = useSelector(selectUser)
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <Brand />
          <p className="small" style={{ marginTop: 12 }}>
            Interview questions, prep eBooks and an ATS resume builder for software engineers.
          </p>
        </div>
        <div>
          <h3>Prepare</h3>
          {Object.entries(CATEGORIES).map(([k, c]) => (
            <Link key={k} to={`/interview-questions/${k}`}>{c.label}</Link>
          ))}
        </div>
        <div>
          <h3>Resources</h3>
          <Link to="/ebooks">eBooks</Link>
          <Link to="/resume-builder">ATS Resume Builder</Link>
          {user ? <Link to="/account">My account</Link> : <Link to="/login">Log in / Sign up</Link>}
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy-policy">Privacy policy</Link>
          <Link to="/terms">Terms</Link>
        </div>
        <div className="base">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
