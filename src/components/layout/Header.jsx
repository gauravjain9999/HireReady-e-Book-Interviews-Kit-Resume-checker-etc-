import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectUser } from '../../store/slices/authSlice'
import { NAV_LINKS } from '../../routes/paths'
import Brand from './Brand'

export default function Header() {
  const [open, setOpen] = useState(false)
  const user = useSelector(selectUser)
  const close = () => setOpen(false)

  return (
    <header className="top">
      <div className="wrap">
        <Brand />
        <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(o => !o)}>
          Menu
        </button>
        <nav className={`nav${open ? ' open' : ''}`} id="nav" aria-label="Main">
          {NAV_LINKS.map(l => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={close}>
              {l.label}
            </NavLink>
          ))}
          {user ? (
            <NavLink to="/account" className="nav-login" onClick={close}>
              My account
            </NavLink>
          ) : (
            <Link to="/login" className="nav-login" onClick={close}>
              Log in
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
