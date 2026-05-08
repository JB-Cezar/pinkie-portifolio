import { useTranslation } from 'react-i18next'
import heroImg from '../assets/hero.png'

function Header() {
  const { t, i18n } = useTranslation()
  const isEnglish = i18n.language === 'en'

  const handleLanguageToggle = () => {
    i18n.changeLanguage(isEnglish ? 'pt' : 'en')
  }

  return (
    <header
      className="header"
      style={{
        backgroundImage: `linear-gradient(120deg, rgba(255, 233, 252, 0.95), rgba(237, 214, 255, 0.9)), url(${heroImg})`,
      }}
    >
      <div className="header-content">
        <p className="brand">{t('brand')}</p>
        <hr className="header-line" />
        <p className="brand-subtitle">{t('brandSubtitle')}</p>
      </div>
      <label className="lang-toggle" htmlFor="lang-toggle">
        <span>PT</span>
        <button
          id="lang-toggle"
          type="button"
          className={`switch ${isEnglish ? 'is-on' : ''}`}
          onClick={handleLanguageToggle}
          aria-label={t('languageLabel')}
          aria-pressed={isEnglish}
        >
          <span className="switch-knob" />
        </button>
        <span>EN</span>
      </label>
    </header>
  )
}

export default Header
