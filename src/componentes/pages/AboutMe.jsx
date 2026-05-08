import { useTranslation } from 'react-i18next'
import heroImg from '../../assets/hero.png'

function AboutMe() {
  const { t } = useTranslation()

  return (
    <section className="page about-page">
      <img src={heroImg} alt={t('aboutPhotoAlt')} className="about-photo" />
      <span className="sticker sticker-1">{t('aboutStickers.one')}</span>
      <span className="sticker sticker-2">{t('aboutStickers.two')}</span>
      <span className="sticker sticker-3">{t('aboutStickers.three')}</span>
      <h2>{t('aboutTitle')}</h2>
      <p>{t('aboutText')}</p>
    </section>
  )
}

export default AboutMe
