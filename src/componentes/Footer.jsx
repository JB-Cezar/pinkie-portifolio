import { useTranslation } from 'react-i18next'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa'

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="footer">
      <div className="footer-social">
        <a href="#" aria-label="WhatsApp">
          <FaWhatsapp />
        </a>
        <a href="#" aria-label="Instagram">
          <FaInstagram />
        </a>
      </div>
      <p>
        © {new Date().getFullYear()} {t('brand')} - {t('footerText')}
      </p>
    </footer>
  )
}

export default Footer
