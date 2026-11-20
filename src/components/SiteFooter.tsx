/**
 * Site footer for inner pages (Figma footer component 339:1313: highlight band,
 * "Based in Bangkok, Thailand").
 */
import { Link } from 'react-router-dom'
import NavLogoMark from './NavLogo'
import { useT } from '../i18n/lang'

export default function SiteFooter() {
  const t = useT()
  return (
    <footer className="footer site-footer">
      <div className="footer-inner">
        <div>
          <Link to="/" className="footer-logo">
            <NavLogoMark />
            <span className="footer-logo-text">Sakdidet</span>
          </Link>
          <p className="footer-copy">{t("©2026 Sakdidet. All Rights Reserved.")}</p>
        </div>
        <div className="footer-right">
          <ul className="footer-nav">
            <li><a href="http://www.linkedin.com/in/sakdidet-suttipol" target="_blank" rel="noopener noreferrer">{t("LinkedIn")}</a></li>
          </ul>
          <div className="footer-location">
            <svg width="10" height="13" viewBox="0 0 10 14" fill="none" aria-hidden="true">
              <path d="M5 0C2.24 0 0 2.24 0 5c0 3.75 5 9 5 9s5-5.25 5-9c0-2.76-2.24-5-5-5zm0 6.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" style={{ fill: 'var(--color-text-muted)' }} />
            </svg>
            {t("Based in Bangkok, Thailand")}
          </div>
        </div>
      </div>
    </footer>
  )
}
