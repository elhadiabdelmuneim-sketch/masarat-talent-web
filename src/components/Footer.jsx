import { Link } from 'react-router-dom'
import lockup from '../assets/logo-lockup.svg'
import { site } from '../site'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src={lockup} alt="Masarat Talent" width="157" height="40" />
          <p>
            An AI-powered cross-border recruitment and talent mobility platform.
            Job seekers never pay.
          </p>
          <p className="footer__legal">
            {site.legalName}, {site.city}. Company registration{' '}
            <span className="nowrap">{site.registration}</span>.
          </p>
        </div>

        <nav className="footer__links" aria-label="Site">
          <h2>Site</h2>
          <Link to="/employers">Employers</Link>
          <Link to="/talent">Job seekers</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy notice</Link>
        </nav>

        <div className="footer__links">
          <h2>Contact</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© 2026 {site.legalName}. All rights reserved.</p>
      </div>
    </footer>
  )
}
