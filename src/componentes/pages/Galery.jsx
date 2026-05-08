import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import heroImg from '../../assets/hero.png'

function Galery() {
  const { t } = useTranslation()
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: t('projects.cards.one.title'),
      date: t('projects.cards.one.date'),
      description: t('projects.cards.one.description'),
      image: heroImg,
    },
    {
      id: 2,
      title: t('projects.cards.two.title'),
      date: t('projects.cards.two.date'),
      description: t('projects.cards.two.description'),
      image: heroImg,
    },
    {
      id: 3,
      title: t('projects.cards.three.title'),
      date: t('projects.cards.three.date'),
      description: t('projects.cards.three.description'),
      image: heroImg,
    },
    {
      id: 4,
      title: t('projects.cards.four.title'),
      date: t('projects.cards.four.date'),
      description: t('projects.cards.four.description'),
      image: heroImg,
    },
  ]

  return (
    <section className="page">
      <h2>{t('projectsTitle')}</h2>
      <p>{t('projectsText')}</p>
      <div className="project-grid">
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            className="project-card"
            onClick={() => setSelectedProject(project)}
          >
            <img src={project.image} alt={project.title} />
            <div>
              <h3>{project.title}</h3>
              <p>{project.date}</p>
            </div>
          </button>
        ))}
      </div>

      {selectedProject && (
        <div
          className="modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null)
            }
          }}
          role="presentation"
        >
          <div className="modal-content">
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProject(null)}
            >
              x
            </button>
            <img src={selectedProject.image} alt={selectedProject.title} />
            <h3>{selectedProject.title}</h3>
            <p className="modal-date">{selectedProject.date}</p>
            <p>{selectedProject.description}</p>
          </div>
        </div>
      )}
    </section>
  )
}

export default Galery
