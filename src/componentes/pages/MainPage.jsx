import { useTranslation } from 'react-i18next'

function MainPage() {
  const { t } = useTranslation()
  const clientComments = t('comments.list', { returnObjects: true })

  return (
    <section className="page hero-section">
      <h1>{t('heroTitle')}</h1>
      <p>{t('heroSubtitle')}</p>

      <div className="main-layout">
        <article className="comments-card">
          <h3>{t('comments.title')}</h3>
          <ul>
            {clientComments.map((comment) => (
              <li key={comment}>{comment}</li>
            ))}
          </ul>
        </article>

        <div className="right-stack">
          <article className="info-card">
            <h3>{t('cards.identityTitle')}</h3>
            <p>{t('cards.identityText')}</p>
          </article>
          <article className="info-card">
            <h3>{t('cards.skillsTitle')}</h3>
            <p>{t('cards.skillsText')}</p>
          </article>
          <article className="info-card">
            <h3>{t('education.title')}</h3>
            <ul>
              <li>{t('education.item1')}</li>
              <li>{t('education.item2')}</li>
              <li>{t('education.item3')}</li>
              <li>{t('education.item4')}</li>
            </ul>
          </article>
          <article className="info-card">
            <h3>{t('languages.title')}</h3>
            <ul>
              <li>{t('languages.item1')}</li>
              <li>{t('languages.item2')}</li>
              <li>{t('languages.item3')}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

export default MainPage
