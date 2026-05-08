import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  pt: {
    translation: {
      brand: 'Pinkie Studio',
      brandSubtitle: 'Arte 2D e design grafico com alma criativa',
      heroTitle: 'Portifolio criativo para destacar sua cliente',
      heroSubtitle:
        'Um visual elegante com foco em identidade, servicos e resultados.',
      pages: {
        home: 'Inicio',
        about: 'Sobre',
        projects: 'Projetos',
      },
      aboutTitle: 'Sobre a profissional',
      aboutText:
        'Ela e uma profissional focada em estrategia, criatividade e resultado. Cada projeto nasce de um processo colaborativo para traduzir a identidade da marca em experiencias visuais memoraveis.',
      aboutPhotoAlt: 'Foto da profissional',
      aboutStickers: {
        one: 'Criativa',
        two: 'Detalhista',
        three: 'Estrategica',
      },
      projectsTitle: 'Projetos em destaque',
      projectsText:
        'Mostre os melhores trabalhos com imagem, descricao curta e resultado obtido.',
      footerText: 'Todos os direitos reservados.',
      languageLabel: 'Idioma',
      cards: {
        identityTitle: 'Identidade visual',
        identityText: 'Construcao de marca com direcao de arte e consistencia.',
        socialTitle: 'Conteudo para redes',
        socialText: 'Planejamento visual e criativo para aumentar engajamento.',
      },
      education: {
        title: 'Escolaridades e diplomas',
        item1: 'Graduacao em Design Grafico',
        item2: 'Pos-graduacao em Marketing Digital',
        item3: 'Diploma em Direcao de Arte e Branding',
      },
      languages: {
        title: 'Linguas faladas',
        item1: 'Portugues (nativo)',
        item2: 'Ingles (avancado)',
        item3: 'Espanhol (intermediario)',
      },
      comments: {
        title: 'Comentarios de clientes',
        list: [
          '"Entrega impecavel e sempre no prazo." - Cliente A',
          '"Nossa marca cresceu muito com o novo posicionamento visual." - Cliente B',
          '"Atendimento humano e resultado profissional." - Cliente C',
        ],
      },
      projects: {
        cards: {
          one: {
            title: 'Rebranding de loja feminina',
            date: 'Janeiro 2026',
            description:
              'Novo conceito visual para fortalecer presenca digital e aumentar reconhecimento da marca.',
          },
          two: {
            title: 'Identidade para consultoria',
            date: 'Novembro 2025',
            description:
              'Criacao de identidade premium com foco em credibilidade para captacao de clientes B2B.',
          },
          three: {
            title: 'Campanha redes sociais',
            date: 'Setembro 2025',
            description:
              'Serie de pecas visuais para lancamento de servico com crescimento de alcance e engajamento.',
          },
          four: {
            title: 'Landing page de servicos',
            date: 'Junho 2025',
            description:
              'Pagina com narrativa estrategica para conversao de leads em contatos qualificados.',
          },
        },
      },
    },
  },
  en: {
    translation: {
      brand: 'Pinkie Studio',
      brandSubtitle: '2D art and graphic design with creative soul',
      heroTitle: 'Creative portfolio to showcase your client',
      heroSubtitle:
        'An elegant visual style focused on identity, services, and outcomes.',
      pages: {
        home: 'Home',
        about: 'About',
        projects: 'Projects',
      },
      aboutTitle: 'About the professional',
      aboutText:
        'She is a professional focused on strategy, creativity, and results. Every project is built through collaboration to translate a brand identity into memorable visual experiences.',
      aboutPhotoAlt: 'Professional portrait',
      aboutStickers: {
        one: 'Creative',
        two: 'Detail-oriented',
        three: 'Strategic',
      },
      projectsTitle: 'Featured projects',
      projectsText:
        'Show top work with images, short descriptions, and achieved outcomes.',
      footerText: 'All rights reserved.',
      languageLabel: 'Language',
      cards: {
        identityTitle: 'Visual identity',
        identityText: 'Brand building with art direction and consistency.',
        socialTitle: 'Social media content',
        socialText: 'Visual and creative planning to increase engagement.',
      },
      education: {
        title: 'Education and diplomas',
        item1: 'Bachelor in Graphic Design',
        item2: 'Postgraduate in Digital Marketing',
        item3: 'Diploma in Art Direction and Branding',
      },
      languages: {
        title: 'Spoken languages',
        item1: 'Portuguese (native)',
        item2: 'English (advanced)',
        item3: 'Spanish (intermediate)',
      },
      comments: {
        title: 'Client testimonials',
        list: [
          '"Flawless delivery and always on time." - Client A',
          '"Our brand grew a lot with the new visual positioning." - Client B',
          '"Human service with professional outcomes." - Client C',
        ],
      },
      projects: {
        cards: {
          one: {
            title: 'Women store rebrand',
            date: 'January 2026',
            description:
              'A new visual concept to strengthen digital presence and boost brand recognition.',
          },
          two: {
            title: 'Consultancy identity',
            date: 'November 2025',
            description:
              'Premium identity design focused on credibility for B2B acquisition.',
          },
          three: {
            title: 'Social media campaign',
            date: 'September 2025',
            description:
              'A set of visual assets for service launch that improved reach and engagement.',
          },
          four: {
            title: 'Service landing page',
            date: 'June 2025',
            description:
              'A strategic narrative page built to convert leads into qualified contacts.',
          },
        },
      },
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'pt',
  fallbackLng: 'pt',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
