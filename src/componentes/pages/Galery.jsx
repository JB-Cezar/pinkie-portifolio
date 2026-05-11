import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import img1 from '../../img/galerry/img 1.webp'
import img2 from '../../img/galerry/img 2.webp'
import img3 from '../../img/galerry/img 3.webp'
import img4 from '../../img/galerry/img 4.webp'
import img5 from '../../img/galerry/img 5.webp'
import img6 from '../../img/galerry/img 6.jpg'
import img7 from '../../img/galerry/img 7.jpg'
import img8 from '../../img/galerry/img 8.jpg'

const GALLERY_IMAGES = [img1, img2, img3, img4, img5, img6, img7, img8]

const DEMO_TITLES = [
  'Ilustração editorial',
  'Personagem em estilo cartoon',
  'Capa para rede social',
  'Estudo de cor e luz',
  'Arte conceitual 2D',
  'Identidade visual ilustrada',
  'Peça promocional',
  'Série de stickers',
  'Fan art com composição própria',
  'Cena ambientada fantasia',
  'Retrato estilizado',
  'Pack de ícones ilustrados',
]

const DEMO_DESCRIPTIONS = [
  'Exploração de paleta rosa e roxo com foco em legibilidade e mood artístico.',
  'Processo partindo de sketch, refinamento de linha e pintura digital final.',
  'Peça pensada para destacar a marca com personalidade e tom leve.',
  'Estudo rápido de formas, sombras e textura para treino de visão.',
  'Briefing aberto: composição central, hierarquia visual e detalhes secundários.',
  'Versão para portfólio com variações de expressão e props.',
  'Trabalho voltado a narrativa visual e sensação de movimento.',
  'Combinação de elementos gráficos flat com profundidade sutil.',
  'Inspirado em referências de arte 2D contemporânea e design gráfico.',
  'Foco em contraste, silhueta legível e acabamento limpo.',
  'Experimento de estilo entre semi-realismo e cartoon.',
  'Entrega pensada para redes: formato quadrado e leitura à distância.',
]

const MONTHS_PT = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
]

function randomPick(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function randomDemoDate() {
  const year = 2022 + Math.floor(Math.random() * 5)
  const month = randomPick(MONTHS_PT)
  const day = 1 + Math.floor(Math.random() * 28)
  return `${day} de ${month} de ${year}`
}

function Galery() {
  const { t } = useTranslation()
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = useMemo(
    () =>
      GALLERY_IMAGES.map((image, index) => ({
        id: index + 1,
        title: randomPick(DEMO_TITLES),
        date: randomDemoDate(),
        description: randomPick(DEMO_DESCRIPTIONS),
        image,
      })),
    [],
  )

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
