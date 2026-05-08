import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function NaveBar() {
  const { t } = useTranslation()

  return (
    <nav className="nav">
      <NavLink to="/">{t('pages.home')}</NavLink>
      <NavLink to="/sobre">{t('pages.about')}</NavLink>
      <NavLink to="/projetos">{t('pages.projects')}</NavLink>
    </nav>
  )
}

export default NaveBar
