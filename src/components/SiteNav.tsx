/**
 * The fixed site navbar for inner pages (/projects, case studies). Links run the page curtain.
 */
import LangToggle from './LangToggle'
import NavMenu from './NavMenu'
import NavLogoMark, { NAV_LOGO_LABEL } from './NavLogo'
import { useT } from '../i18n/lang'
import TransitionLink from '../transition/TransitionLink'

export default function SiteNav() {
  const t = useT()
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <TransitionLink to="/" className="nav-logo" aria-label={NAV_LOGO_LABEL}>
          <NavLogoMark />
        </TransitionLink>
        <ul className="nav-links">
          <li><TransitionLink to="/#experience">{t("About Me")}</TransitionLink></li>
          <li><TransitionLink to="/projects">{t("Project")}</TransitionLink></li>
          <li><TransitionLink to="/#skills">{t("Skills")}</TransitionLink></li>
          <li><TransitionLink to="/#experience">{t("Experience")}</TransitionLink></li>
        </ul>
        <LangToggle />
        <a href="mailto:sakdidetsuttipol@hotmail.com" className="btn-sayhi">{t("Say hi")}</a>
        <NavMenu items={[{ label: 'About Me', to: '/#experience' }, { label: 'Project', to: '/projects' }, { label: 'Skills', to: '/#skills' }, { label: 'Experience', to: '/#experience' }]} />
      </div>
    </nav>
  )
}
