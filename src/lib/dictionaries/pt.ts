import type { Dictionary } from '../i18n';
import { chatPt } from '../chat/script.pt';

export const pt: Dictionary = {
  meta: { homeTitle: 'Jahat Trinidad · Design Engineer — Frontend e produto', homeDescription: 'Jahat Trinidad, design engineer em Lima, Peru. Projeto e desenvolvo produtos web de ponta a ponta, do primeiro esboço ao site publicado. Veja meus projetos.', ogImageAlt: 'Jahat Trinidad em uma colina ao pôr do sol, ao lado da frase «Crio produtos que as pessoas realmente usam».', workDescription: 'Projetos de Jahat Trinidad, design engineer em Lima: estudos de caso, apps web, ferramentas e experimentos, com a minha parte, o stack e links do código.', notesDescription: 'Notas de Jahat Trinidad, design engineer em Lima: ensaios e tutoriais em inglês sobre como desenho, desenvolvo e publico produtos web, e minhas decisões.', linksDescription: 'Os links de Jahat Trinidad, design engineer em Lima, Peru: projetos, notas, currículo, contato e perfis no GitHub, LinkedIn, YouTube, Instagram e X.', ogSignature: 'Jahat Trinidad · jahattrinidad.com', workWhat: 'Produtos web e estudos de caso', notesWhat: 'Sobre design e código', linksWhat: 'Perfis, currículo e contato', aboutDescription: 'Sobre Jahat Trinidad, design engineer em Lima, Peru: como passei de desmontar coisas a criar produtos web, o que estudo e como trabalho no dia a dia.', aboutWhat: 'Minha história e como trabalho', projectWhat: 'Projeto web', projectSignatures: ['Por Jahat Trinidad, design engineer.', 'Um projeto do portfólio de Jahat Trinidad.', 'Do portfólio de Jahat Trinidad, design engineer em Lima.', 'Um projeto do portfólio de Jahat Trinidad, design engineer em Lima, no Peru.', 'Do portfólio de Jahat Trinidad, design engineer em Lima, Peru: o que é, como funciona e por quê.', 'Um projeto do portfólio de Jahat Trinidad, design engineer em Lima, Peru, que desenha e desenvolve para a web.', 'Do portfólio de Jahat Trinidad, design engineer em Lima, Peru: o que faz, como foi construído e as decisões por trás.'], postSignatures: ['Por Jahat Trinidad, design engineer.', 'Uma nota de Jahat Trinidad, design engineer em Lima.', 'Uma nota de Jahat Trinidad, design engineer em Lima, Peru, sobre a web.', 'Uma nota de Jahat Trinidad, design engineer em Lima, Peru, sobre como criar para a web.', 'Uma nota de Jahat Trinidad, design engineer em Lima, Peru, sobre como desenhar e desenvolver para a web.', 'Uma nota de Jahat Trinidad, design engineer em Lima, Peru, sobre como desenhar, desenvolver e publicar produtos web.', 'Das notas de Jahat Trinidad, design engineer em Lima, Peru, sobre como desenhar, desenvolver e publicar produtos web de ponta a ponta.'] },
  nav: { home: 'Início', brand: 'Jahat Trinidad', brandInside: '@trinitybytes', navigation: 'Navegação principal', skipToContent: 'Ir para o conteúdo', links: 'Links', work: 'Projetos', experience: 'Experiência', notes: 'Notas', about: 'Sobre mim', contact: 'Contato', openMenu: 'Abrir menu', closeMenu: 'Fechar menu', elsewhere: 'Por aí', availability: 'Disponível para estágio.', language: 'Idioma' },
  home: {
    hero: { role: 'Design Engineer · Frontend e produto', headline: ['Desenho produtos e os desenvolvo,', 'do esboço ao código que funciona.'], promise: 'Nada se perde entre o design e o código: fica bom, funciona e chega mais rápido.', cta: 'Ver projetos', projectsLabel: 'Projetos em destaque', position: (current, total) => `${current} de ${total}`, show: (project) => `Mostrar ${project}`, pause: 'Pausar o mural de projetos', play: 'Reproduzir o mural de projetos' },
    work: { marker: 'Projetos selecionados', headline: 'Abra o que quiser.', sub: 'Por fora, o que faz pelas pessoas. Por dentro, como eu construí.', seeAll: (count) => `Ver todos os projetos · ${count}`, open: 'Ver detalhes técnicos', close: 'Ocultar detalhes técnicos', opened: (project) => `${project} por dentro`, rows: { stack: 'Stack', owned: 'Minha contribuição', decision: 'Decisão principal' } },
    values: {
      marker: 'O que você ganha', headline: ['Lançamentos mais rápidos.', 'Menos repasses.', 'Sem retrabalho.'], sub: 'O que sua equipe ganha com uma pessoa que desenha e desenvolve. Cada ponto é comprovado em um produto que lancei.', open: 'Como eu faço', close: 'Fechar',
      rows: [
        { title: 'De ideias a produtos funcionais, rápido.', description: 'Levo uma ideia inicial a um produto que as pessoas podem usar, sem esperar por um designer e um desenvolvedor separados.', practice: 'Uma primeira versão funcional na primeira semana.', detail: 'Uma versão inicial pronta para publicação cedo, seguida de pequenas versões etiquetadas, em vez de um desenvolvimento longo e invisível.' },
        { title: 'Uma ponte entre design e engenharia.', description: 'Falo as duas línguas: designs que seus engenheiros conseguem construir e código que seus designers reconhecem como seu.', practice: 'Versões pequenas e numeradas.', detail: 'Mudanças de interface e desempenho saem em versões pequenas, às vezes várias no mesmo dia, nunca em uma grande entrega.' },
        { title: 'Feito para crescer, não para refazer.', description: 'Planejo o que vem depois para que novas funções se integrem ao que existe, sem começar do zero.', practice: 'Ampliar a base, sem bifurcá-la.', detail: 'Novas funções chegam à mesma Worker API, sem descartar a primeira versão.' },
      ],
      proof: 'Prova', gardenTitle: 'Inspiration Garden', gardenDescription: 'Uma ferramenta para guardar referências de design, ferramentas, bibliotecas, artigos e tutoriais que encontro na web. Desenhada, desenvolvida e lançada por mim.', facts: [{ figure: '7 dias', description: 'do primeiro commit ao lançamento' }, { figure: '1 pessoa', description: 'produto, design e código' }, { figure: '1 semana', description: 'do lançamento a novas funções' }], gardenLink: 'Como o Garden foi criado', pause: 'Pausar o vídeo de fundo', play: 'Reproduzir o vídeo de fundo',
    },
    experience: { marker: 'Experiência', headline: 'Onde já contribuí', sub: 'Trabalho, voluntariado e o que faço fora da sala de aula — e o que cada experiência deixou.' },
    notes: { marker: 'Notas', headline: 'Notas sobre criar coisas', latest: 'Artigo mais recente', also: 'Também publicado', inLanguage: { en: 'em inglês', es: 'em espanhol', pt: 'em português' } },
    about: { marker: 'Sobre mim', heading: 'Eu desmontava coisas. Agora eu as construo.', text: 'Curioso desde criança, eu desmontava tudo para ver como funcionava por dentro. Depois vieram o design gráfico, a docência e agora Engenharia de Software na UPC.', link: 'Mais sobre mim', photosAlt: 'Duas fotos que se unem em uma: mãos formam um coração em volta de uma cachoeira na floresta.' },
    outside: {
      work: { marker: '03 — PROJETOS SELECIONADOS', seeAll: (count) => `Ver todos os projetos · ${count}` }
    },
    inside: {
      work: { marker: '03 — PROJETOS SELECIONADOS · COMO FORAM FEITOS', headline: 'Como cada um foi feito', seeAll: (count) => `Ver todos os projetos · ${count}`, rowLabels: { stack: 'Stack', owned: 'Minha contribuição', decision: 'Decisão principal' } },
    },
  },
  work: { eyebrow: 'PROJETOS · PRODUTOS, FERRAMENTAS E EXPERIMENTOS', headline: 'Coisas que desenhei e desenvolvi, do primeiro esboço ao site publicado.', sub: 'Os destaques trazem a história completa. Depois, mais projetos e, no fim, pequenos experimentos.', featuredMarker: '01 — DESTAQUES', moreMarker: '02 — MAIS PROJETOS', moreHeading: 'Mais projetos', featuredHeading: 'Projetos em destaque', solo: 'Individual', moreSub: 'Ferramentas, páginas e jogos publicados. Menores em escopo, feitos com o mesmo cuidado.', experimentsMarker: '03 — PEQUENOS EXPERIMENTOS', experimentsHeading: 'Pequenos experimentos', seeProject: 'Ver projeto', live: 'Ver site', code: 'Código', play: 'Jogar', moreExperiments: 'Mais experimentos no GitHub', stars: (count) => (count === 1 ? '1 estrela' : `${count} estrelas`), forks: (count) => (count === 1 ? '1 fork' : `${count} forks`), updated: (date) => `atualizado ${date}` },
  caseStudy: { allWork: 'Todos os projetos', nextProjectHeading: 'Próximo projeto', scrollableTable: (title) => `${title} — tabela rolável`, eyebrow: 'ESTUDO DE CASO', openProject: 'Abrir projeto', source: 'Código no GitHub', atAGlance: 'EM RESUMO', myRole: 'Meu papel', builtWith: 'Feito com', status: 'Status', contributors: 'Quem contribui', problemMarker: '01 — O PROBLEMA', requirements: 'Requisitos', constraint: 'Restrição', featuresMarker: '02 — O QUE FAZ', underTheHood: 'Por dentro', decisionsMarker: '03 — DECISÕES', choice: 'A escolha', why: 'Por quê', cost: 'O custo', mistakesMarker: '04 — ONDE ERREI', growthMarker: '05 — COMO CRESCEU' },
  notes: { eyebrow: 'Notas · textos e outros sites', writingMarker: '01 — TEXTOS', writingHeading: 'Ensaios e tutoriais', essay: 'Ensaio', tutorial: 'Tutorial', elsewhereLatest: 'Por aí · Recentes', allWriting: 'Todos os textos', rssFeed: 'Feed RSS', latest: 'Recente', headline: 'O que aprendo ao criar, escrito para não esquecer.', sub: 'Ensaios sobre como decido e tutoriais para seguir passo a passo.', allNotes: 'Todas as notas' },
  // "Por que eu construo": traduzido do relato do próprio Jahat (2026-11-27).
  about: {
    eyebrow: 'Sobre mim · quem sou',
    headline: 'Sou Jahat, design engineer em\u00a0Lima, Peru.',
    sub: 'Projeto e desenvolvo produtos web de ponta a ponta, do primeiro esboço ao site publicado.',
    shortMarker: '01 — A VERSÃO CURTA',
    shortHeading: 'Projeto produtos e depois os construo.',
    intro: 'Sou estudante de Engenharia de Software na UPC e projeto e desenvolvo produtos completos. Antes do código, passei três anos como designer gráfico, então a aparência e o funcionamento de um produto vêm da mesma pessoa.',
    portraitAlt: 'Jahat Trinidad encostado em uma árvore em um parque, na luz quente da tarde.',
    facts: [
      { label: 'Função', value: 'Design engineer · frontend e produto' },
      { label: 'Estudos', value: 'Engenharia de Software na UPC, 6º semestre' },
      { label: 'Desenhando desde', value: '2019, como designer gráfico' },
      { label: 'Construo com', value: 'TypeScript, Vue, React e Astro' },
    ],
    storyMarker: '02 — COMO CHEGUEI AQUI',
    storyHeading: 'Eu desmontava coisas. Agora eu as construo.',
    storyNote: 'Os cargos por trás desta história, com datas e detalhes, estão na minha experiência.',
    seeExperience: 'Ver minha experiência',
    whyLabel: 'Por que eu construo',
    why: [
      { label: 'Na infância', text: 'Sempre fui curioso. As pessoas próximas lembram que, desde pequeno, eu desmontava tudo o que encontrava para ver como era feito por dentro. Aos poucos fui entendendo mais, de brinquedos a perfumes, aprendi a montá-los de novo e comecei a consertar meus brinquedos quebrados.' },
      { label: 'Crescendo', text: 'Sempre tive aptidões criativas e me aproximei da música, do teatro e do debate. Isso, somado ao meu gosto por bom design, me levou a aprender design, produção audiovisual e temas afins.' },
      { label: 'Depois, o código', text: 'Mais tarde conheci a programação e me apaixonei por ela. Parecia quase um superpoder: eu podia construir o que a minha imaginação criasse. Por isso fui para o desenvolvimento: é onde se juntam as paixões que tive a vida toda.' },
    ],
    pathLabel: 'O caminho até aqui',
    path: [
      { years: '2019–2022', text: 'Comecei no design gráfico. Na Bionutricel construí uma marca a partir da pesquisa de mercado e depois suas redes sociais e materiais impressos. Em 2022 também redesenhei a identidade da Alto Huallaga Radio & TV.' },
      { years: '2022–2023', text: 'Na Prefeitura de Oxapampa monitorei mais de 30 câmeras, escrevi os relatórios diários de incidentes e cuidei das redes sociais do escritório de segurança como community manager.' },
      { years: '2023', text: 'Dei aulas em uma escola de ensino médio em Madre de Dios. Criei um curso que apresentou aos alunos o desenvolvimento web e a criação de conteúdo, ensinei programação com VS Code e edição com Photoshop e OpenShot, e coordenei as atividades musicais da escola.' },
      { years: '2024–atual', text: 'Comecei Engenharia de Software na UPC, em Lima. Desde então projeto e desenvolvo produtos web de ponta a ponta. O Inspiration Garden é um que fiz sozinho: produto, design e código.' },
    ],
    quote: 'O trabalho com marcas me ensinou sistemas; ensinar me ensinou a explicar; e gerenciar comunidades me ensinou a ouvir usuários. Uso os três sempre que crio.',
    workMarker: '03 — COMO TRABALHO',
    workHeading: 'Passos curtos, publicados cedo e por escrito.',
    principles: [
      { title: 'Design e código nas mesmas mãos', text: 'Projeto uma funcionalidade e a desenvolvo eu mesmo, assim nada se perde na passagem entre um e outro.' },
      { title: 'Algo funcionando, cedo', text: 'Primeiro coloco diante das pessoas uma versão simples que funcione, depois refino o que elas realmente usam.' },
      { title: 'Versões pequenas, decisões por escrito', text: 'Publico em passos pequenos e versionados e escrevo por que escolhi o que escolhi. Algumas dessas notas acabam neste site.' },
    ],
    notesLink: 'Leia como eu decido, nas minhas notas',
    educationMarker: '04 — ESTUDOS E IDIOMAS',
    educationHeading: 'Ainda aprendendo, em três idiomas.',
    languagesLabel: 'Idiomas',
    languages: [
      { name: 'Espanhol', level: 'Nativo' },
      { name: 'Inglês', level: 'Avançado · EF SET C2' },
      { name: 'Português', level: 'Básico · A2' },
    ],
  },
  experience: { carriesOver: 'O que levo para sua equipe', inPractice: (what) => `Ao construir: ${what}`, now: 'atual', groups: { work: 'Trabalho', volunteering: 'Voluntariado', 'beyond-class': 'Fora da sala de aula', education: 'Estudos' } },
  lens: { lookInside: 'Olhar dentro', backOutside: 'Voltar para fora', escapeKey: 'Esc', insideAnnouncement: 'Vista interna: como cada parte foi feita', outsideAnnouncement: 'Vista externa' },
  contact: { marker: 'Contato', headline: 'Precisa de alguém que desenhe e desenvolva? Vamos\u00a0conversar.', availability: 'Estou disponível para um estágio em frontend ou engenharia de design de produto, em Lima ou remoto.', copyEmail: 'Copiar meu e-mail', linkedIn: 'LinkedIn', cv: 'CV (PDF)', or: 'Ou', composerLabel: 'Sua mensagem', send: 'Enviar', copied: 'E-mail copiado' },
  chat: chatPt,
  footer: { navigate: 'Navegar', elsewhere: 'Por aí', builtWith: 'Feito com Astro · código no GitHub', rss: 'RSS', copyright: (year) => `© ${year} Jahat Trinidad` },
  projectPage: { eyebrow: 'PROJETO', howMarker: '01 — COMO FUNCIONA', decisionMarker: '02 — A DECISÃO-CHAVE', insteadOf: (rejected) => `Em vez de: ${rejected}` },
  project: { role: 'Papel', timeframe: 'Período', stack: 'Stack' },
  post: { readingTime: (minutes) => `${minutes} min de leitura`, inThisPost: 'Neste post', published: 'Publicado primeiro no dev.to', updated: 'Atualizado', author: 'Escrito por Jahat Trinidad', authorRole: 'Design engineer, frontend e produto. Disponível para estágio.', write: 'Escreva para mim', keepReading: 'Continuar lendo', copy: 'Copiar', copied: 'Copiado', code: 'Código', note: 'Nota' },
  links: { description: 'Desenho e desenvolvo produtos, do primeiro esboço ao site publicado.', availability: 'Disponível para estágio · Lima, Peru', workTitle: 'Ver meus projetos', workSub: (projects, caseStudies) => `${projects} ${projects === 1 ? 'projeto' : 'projetos'} · ${caseStudies} ${caseStudies === 1 ? 'estudo de caso' : 'estudos de caso'}`, notesTitle: 'Ler minhas notas', notesSub: 'Ensaios e tutoriais', writeTitle: 'Escreva para mim', writeSub: 'Uma conversa breve, direto para minha caixa de entrada', cvTitle: 'Baixar meu CV', cvSub: 'PDF · Português', elsewhere: 'Por aí' },
  common: { readMore: 'Ler mais', problem: 'O problema', myPart: 'Minha contribuição', whatItDoes: 'O que faz', teamOf: (size) => size === 1 ? 'Individual' : `Equipe de ${size}`, newTab: '(abre em uma nova aba)' },
};
