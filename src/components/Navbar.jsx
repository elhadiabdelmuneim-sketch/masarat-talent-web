import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import lockup from '../assets/logo-lockup.svg'
import Arrow from './Arrow'
import './Navbar.css'

const links = [
  { to: '/employers', label: 'Employers' },
  { to: '/talent', label: 'Job seekers' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Close the phone menu after moving to another page.
  useEffect(() => {
    setOpen(false)
  }, [location])

  // Close the phone menu with the Escape key.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = ({ isActive }) => (isActive ? 'navbar__link is-active' : 'navbar__link')

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" aria-label="Masarat Talent home">
          <img src={lockup} alt="" width="157" height="40" />
        </Link>

        <nav className="navbar__links" aria-label="Main">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}
          <Link to="/employers#request" className="plate plate--sm">
            <span className="plate__mark"><Arrow size={14} /></span>
            <span className="plate__text">Request talent</span>
          </Link>
        </nav>

        <button
          type="button"
          className="navbar__burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          <span className={open ? 'navbar__bars is-open' : 'navbar__bars'} aria-hidden="true">
            <span /><span /><span />
          </span>
        </button>
      </div>

      <nav id="mobile-menu" className="navbar__mobile" aria-label="Main, phone menu" hidden={!open}>
        {links.map(({ to, label }) => (
          <NavLink key={to} to={to} className={linkClass}>
            {label}
          </NavLink>
        ))}
        <Link to="/employers#request" className="plate">
          <span className="plate__mark"><Arrow size={16} /></span>
          <span className="plate__text">Request talent</span>
        </Link>
      </nav>
    </header>
  )
}
