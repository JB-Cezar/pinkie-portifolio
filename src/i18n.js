import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  pt: {
    translation: {
      brand: 'Pinkie Studio',
      brandSubtitle: 'Arte 2D e design grafico com alma criativa',
      heroTitle: 'Minha pagina criativa para destacar meu trabalho',
      heroSubtitle:
        'Um desing elegante com foco em identidade, servicos e resultados.',
      pages: {
        home: 'Inicio',
        about: 'Sobre',
        projects: 'Projetos',
      },
      aboutTitle: 'Sobre mim',
      aboutParagraphs: [
        'Oi! Eu sou a Pinkie 💖',
        'Artista digital, criadora de personagens e uma pessoa que simplesmente nasceu querendo criar coisas 😀✨',
        'Mesmo sem uma longa carreira profissional ainda, a arte sempre fez parte da minha vida. Já participei de trabalhos voluntários com marketing e atualmente continuo explorando diferentes estilos dentro da arte digital, principalmente line art e criação de OCs (Original Characters), que são minhas partes favoritas do processo criativo.',
        'Meu estilo é bem variado porque adoro experimentar ideias novas, desenvolver personagens e transformar conceitos em algo único e divertido. Ainda estou construindo minha marca e começando oficialmente nessa área, mas cada projeto é uma oportunidade de aprender, evoluir e criar algo especial.',
        'Além da criatividade, acredito muito em respeito, alegria e honestidade no trabalho com outras pessoas 💫',
        'E entre um desenho e outro… existe também um sonho: um dia trabalhar na Pixar ou na Sony Animation 🎬✨',
        'Seja bem-vindo ao meu cantinho criativo 💖',
      ],
      aboutPhotoAlt: 'Foto da Pinkie',
      aboutStickers: {
        emojis: [
          '🎨',
          '✨',
          '🖌️',
          '💜',
          '🌸',
          '⭐',
          '💡',
          '🦄',
          '🎭',
          '💘',
          '🌈',
          '🍥',
          '👩‍🎨',
          '🦋',
          '🎬',
          '🔮',
          '📝',
          '💫',
          '🎀',
          '☁️',
          '🌙',
          '💖',
          '✏️',
          '🖍️',
          '🎪',
          '💗',
        ],
      },
      projectsTitle: 'Projetos em destaque',
      projectsText:
        'Mostre os melhores trabalhos com imagem, descricao curta e resultado obtido.',
      footerText: 'Todos os direitos reservados.',
      languageLabel: 'Idioma',
      cards: {
        identityTitle: 'Identidade visual',
        identityText: 'Construcao de marca com direcao de arte e consistencia.',
        skillsTitle: 'Habilidades',
        skillsText:
          'Ilustracao digital, composicao, tipografia, identidade visual, direcao de arte e dominio do pacote Adobe e ferramentas de arte 2D.',
      },
      education: {
        title: 'Escolaridades e diplomas',
        item1: 'Ensino medio completo (Escola Estadual Liceu de Arruda Müller)',
        item2: 'Secretariado (Escola Mega Cursos)',
        item3: 'Imersão Google Ads (Escola Brasileira de Marketing Digital)',
        item4: 'Imersão Meta Ads (Escola Brasileira de Marketing Digital)',
      },
      languages: {
        title: 'Linguas faladas',
        item1: 'Portugues (nativo)',
        item2: 'Ingles (Alta fluência)',
        item3: 'Espanhol (Baixa fluência)',
      },
      comments: {
        title: 'Comentarios de clientes',
        list: [
          '"Fiquei simplesmente apaixonada pelo trabalho! 🥰 As artes ficaram modernas, elegantes e exatamente do jeito que eu imaginava para minha marca. Depois que começamos a postar os designs novos, o engajamento das redes sociais aumentou muito e recebi vários elogios dos clientes." - Mariana Souza',
          '"O atendimento foi excelente do começo ao fim. As artes para divulgação ficaram muito profissionais e ajudaram bastante nas promoções da hamburgueria. Recomendo para qualquer empresa que queira melhorar sua presença nas redes sociais." - Carlos Henrique',
          '"Trabalho incrível!  Além de ser super atenciosa, ela conseguiu transformar minhas ideias em uma identidade visual linda e organizada. Meu Instagram ficou muito mais profissional e hoje passo muito mais confiança para os clientes." - Fernanda Lima',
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
      brandSubtitle: '2D art and graphic design with a creative soul',
      heroTitle: 'My creative page to showcase my work',
      heroSubtitle:
        'Elegant design focused on identity, services, and results.',
      pages: {
        home: 'Home',
        about: 'About',
        projects: 'Projects',
      },
      aboutTitle: 'About me',
      aboutParagraphs: [
        "Hi! I'm Pinkie 💖",
        "I'm a digital artist, I design characters, and I'm someone who was simply born wanting to create things 😀✨",
        "Even though I don't have a long professional career yet, art has always been part of my life. I've volunteered in marketing, and I'm still exploring different styles in digital art—especially line art and creating OCs (original characters), which are my favorite parts of the creative process.",
        "My style is pretty varied because I love trying new ideas, developing characters, and turning concepts into something unique and fun. I'm still building my brand and taking my first official steps in this field, but every project is a chance to learn, grow, and create something special.",
        'Beyond creativity, I truly believe in respect, joy, and honesty when working with others 💫',
        'And between one drawing and the next… I also have a dream: one day working at Pixar or Sony Animation 🎬✨',
        'Welcome to my little creative corner 💖',
      ],
      aboutPhotoAlt: "Pinkie's portrait",
      aboutStickers: {
        emojis: [
          '🎨',
          '✨',
          '🖌️',
          '💜',
          '🌸',
          '⭐',
          '💡',
          '🦄',
          '🎭',
          '💘',
          '🌈',
          '🍥',
          '👩‍🎨',
          '🦋',
          '🎬',
          '🔮',
          '📝',
          '💫',
          '🎀',
          '☁️',
          '🌙',
          '💖',
          '✏️',
          '🖍️',
          '🎪',
          '💗',
        ],
      },
      projectsTitle: 'Featured projects',
      projectsText:
        'Show your best work with images, a short description, and the outcome achieved.',
      footerText: 'All rights reserved.',
      languageLabel: 'Language',
      cards: {
        identityTitle: 'Visual identity',
        identityText: 'Brand building with art direction and consistency.',
        skillsTitle: 'Skills',
        skillsText:
          'Digital illustration, composition, typography, visual identity, art direction, and proficiency with the Adobe suite and 2D art tools.',
      },
      education: {
        title: 'Education and diplomas',
        item1: 'High school diploma (Liceu de Arruda Müller State School)',
        item2: 'Secretarial studies (Mega Cursos)',
        item3: 'Google Ads immersion (Brazilian School of Digital Marketing)',
        item4: 'Meta Ads immersion (Brazilian School of Digital Marketing)',
      },
      languages: {
        title: 'Languages spoken',
        item1: 'Portuguese (native)',
        item2: 'English (high fluency)',
        item3: 'Spanish (low fluency)',
      },
      comments: {
        title: 'Client testimonials',
        list: [
          '"I simply fell in love with the work! The art turned out modern, elegant, and exactly how I imagined it for my brand. After we started posting the new designs, engagement on social media went up a lot and I got lots of compliments from customers." - Mariana Souza',
          '"The service was excellent from start to finish. The promotional graphics looked very professional and helped a lot with the burger joint\'s promotions. I recommend her to any business that wants to improve its presence on social media." - Carlos Henrique',
          '"Incredible work! Besides being super attentive, she turned my ideas into a beautiful, organized visual identity. My Instagram looks much more professional now and I project a lot more confidence to customers." - Fernanda Lima',
        ],
      },
      projects: {
        cards: {
          one: {
            title: "Women's store rebrand",
            date: 'January 2026',
            description:
              'A new visual concept to strengthen digital presence and increase brand recognition.',
          },
          two: {
            title: 'Identity for a consultancy',
            date: 'November 2025',
            description:
              'Premium identity creation focused on credibility to attract B2B clients.',
          },
          three: {
            title: 'Social media campaign',
            date: 'September 2025',
            description:
              'A series of visual pieces for a service launch with growth in reach and engagement.',
          },
          four: {
            title: 'Services landing page',
            date: 'June 2025',
            description:
              'A page with a strategic narrative to convert leads into qualified contacts.',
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
