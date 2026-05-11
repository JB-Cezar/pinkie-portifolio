import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import heroImg from '../../img/foto de perfil/perfil.jpg'

function buildStickerLayout(count) {
  return Array.from({ length: count }, () => {
    const top = `${2 + Math.random() * 88}%`
    const horizontal = Math.random()
    const useRight = horizontal < 0.42
    const axis = useRight
      ? { right: `${Math.random() * 78}%`, left: undefined }
      : { left: `${Math.random() * 82}%`, right: undefined }

    return {
      top,
      ...axis,
      fontSize: `${1.15 + Math.random() * 1.35}rem`,
      animationDelay: `${Math.random() * 4.5}s`,
      animationDuration: `${3.8 + Math.random() * 3.2}s`,
      opacity: `${0.78 + Math.random() * 0.22}`,
    }
  })
}

function AboutMe() {
  const { t } = useTranslation()
  const emojis = t('aboutStickers.emojis', { returnObjects: true })
  const paragraphs = t('aboutParagraphs', { returnObjects: true })
  const emojiCount = Array.isArray(emojis) ? emojis.length : 0

  const stickerLayouts = useMemo(
    () => buildStickerLayout(emojiCount),
    // Posições semi-aleatórias: dependem só da quantidade de emojis no i18n.
    // eslint-disable-next-line react-hooks/preserve-manual-memoization -- emojiCount é um número estável derivado do array
    [emojiCount],
  )

  return (
    <section className="page about-page">
      <div className="about-body">
        <img src={heroImg} alt={t('aboutPhotoAlt')} className="about-photo" />
        <div className="about-text">
          <h2>{t('aboutTitle')}</h2>
          <div className="about-paragraphs">
            {Array.isArray(paragraphs) &&
              paragraphs.map((block, index) => (
                <p key={`about-p-${index}`}>{block}</p>
              ))}
          </div>
        </div>
      </div>

      <div className="about-stickers-layer" aria-hidden="true">
        {Array.isArray(emojis) &&
          emojis.map((emoji, index) => (
            <span
              key={`about-sticker-${index}`}
              className="about-sticker"
              style={stickerLayouts[index] ?? {}}
            >
              {emoji}
            </span>
          ))}
      </div>
    </section>
  )
}

export default AboutMe
