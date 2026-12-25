export const languages = { pt: 'Português', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'pt';

export const localeTag: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };

/** `/pt/themes/carmilla/` → `pt`. */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  return seg in languages ? (seg as Lang) : defaultLang;
}

/** Caminho sem o prefixo de idioma: `/pt/themes/` → `/themes/`. */
export function stripLang(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] in languages) parts.shift();
  return '/' + parts.join('/') + (parts.length ? '/' : '');
}

/** Monta a URL de uma rota num idioma. As rotas são idênticas entre idiomas. */
export function localePath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const withSlash = clean.endsWith('/') ? clean : `${clean}/`;
  return `/${lang}${withSlash === '/' ? '/' : withSlash}`;
}

export const ui = {
  pt: {
    'nav.home': 'Início',
    'nav.label': 'Navegação principal',
    'nav.themes': 'Temas',
    'nav.extensions': 'Extensões',
    'nav.projects': 'Projetos',
    'nav.about': 'Sobre',
    'nav.skip': 'Pular para o conteúdo',

    'home.title': 'muowl — temas de cores para VS Code',
    'home.lead': 'Um tema quase preto para VS Code que usa pouca cor, sempre com o mesmo sentido. O vermelho marca o fluxo de controle e as tags; as outras palavras reservadas ficam em cinza. Gratuito e de código aberto, como todos os temas do muowl.',
    'home.description': 'muowl publica temas de cores gratuitos e de código aberto para VS Code. Conheça o Cadenza, um tema quase preto que reserva o vermelho para o fluxo de controle, e as outras paletas.',
    'home.cta.install': 'Instalar pelo Marketplace',
    'home.cta.theme': 'Conhecer o Cadenza',
    'cadenza.solo': 'Isolar uma cor',
    'cadenza.solo.all': 'Todas as cores',
    'cadenza.code': 'Código de exemplo',
    'cadenza.note': 'Exemplo do repositório do tema, com as cores da sintaxe do Cadenza. Na variante Chandelier, o bronze substitui o vermelho, que fica só para os erros.',
    'home.cta.guide': 'Como instalar e usar',
    'screenshot.open': 'Abrir captura completa',
    'home.themes.title': 'Outros temas do muowl',
    'home.themes.subtitle': 'O mesmo trecho de código em cada paleta.',
    'home.projects.title': 'Projetos',
    'home.projects.subtitle': 'Por trás das cores',
    'home.projects.lead': 'Paletas compartilhadas, geração de arquivos e verificações de contraste. Conheça as decisões técnicas por trás dos temas.',
    'home.all.themes': 'Todos os temas',
    'home.all.projects': 'Conhecer os projetos',

    'themes.title': 'Temas',
    'themes.subtitle': 'Cadenza, Vesperveil, Cinder e Carmilla para VS Code',
    'themes.lead':
      'Cada tema tem sua própria paleta. Nas páginas abaixo, você pode ver as cores, os exemplos de código e os links para instalar.',
    'themes.view': 'Ver o tema',
    'themes.tokens': 'tokens',
    'themes.flavors': 'variantes',

    'theme.install': 'Abrir no VS Code Marketplace',
    'theme.install.title': 'Instalar',
    'theme.install.cta': 'Como instalar',
    'theme.preview': 'Ver no editor',
    'theme.install.steps': 'Instale a extensão e abra “Preferences: Color Theme” na paleta de comandos do VS Code para escolher o tema.',
    'theme.install.variants': 'Opções na lista de temas',
    'theme.install.terminal': 'Pelo terminal',
    'theme.openvsx': 'Open VSX',
    'theme.download': 'Baixar VSIX',
    'theme.download.hint': 'Para instalar o pacote, use “Extensions: Install from VSIX…” no VS Code.',
    'theme.github': 'Ver no GitHub',
    'theme.palette.title': 'A paleta',
    'theme.palette.subtitle': 'as treze cores do Carmilla e seus usos',
    'theme.editor.title': 'No editor',
    'theme.editor.subtitle': 'prévia com as regras de sintaxe do tema para TypeScript',
    'theme.carmilla.release': 'A versão 1.8.0 alinha as cores entre Rust, Java, C, C++, C#, Python e TypeScript: cada papel mantém a mesma cor em todas as linguagens, também quando o language server inicia.',
    'theme.vesperveil.editor.title': 'As cores da sintaxe.',
    'theme.vesperveil.editor.lead': 'Rosa mais vivo nas palavras-chave, dourado quente nas funções, lavanda nos tipos e verde nas strings. As variáveis usam marfim e os comentários, itálico.',
    'theme.cinder.editor.title': 'Coral, ouro e verde-pátina.',
    'theme.cinder.editor.lead': 'O fundo é carvão quente e as variáveis usam tons neutros. Palavras-chave em coral, funções em ouro e strings em verde-pátina.',
    'theme.cinder.palette.title': 'As cores do Cinder.',
    'theme.contrast.title': 'Contraste da paleta.',
    'theme.anatomy.title': 'Cores da sintaxe',
    'theme.anatomy.subtitle': 'a cor usada em cada elemento do código',
    'theme.flavors.title': 'Variantes',
    'theme.flavors.subtitle': 'compare as paletas e selecione uma variante',
    'theme.flavors.lead': 'Carmilla usa vinho rosado e carmim; Amethyst combina violeta e ametista; Moonstone traz azul-céu sobre ardósia. Texto creme, comentários malva e as demais cores de sintaxe são compartilhados. Selecione uma variante para comparar a paleta e o código.',
    'theme.flavors.active': 'ativo',
    'theme.back': 'Todos os temas',
    'theme.wip': 'em construção',
    'theme.wip.note':
      'Ainda não publicado no Marketplace. A paleta já está fechada e o código é aberto — dá para instalar do fonte.',
    'theme.anchors.title': 'Da personagem à tela',
    'theme.anchors.subtitle': 'a cor bruta e a cor que sobreviveu ao contraste',
    'theme.anchors.lead':
      'As âncoras são as cores tiradas direto da arte. Quase nenhuma passa em contraste sobre o fundo do editor — então cada uma foi ajustada até passar, preservando o matiz. As razões abaixo são calculadas sobre o fundo, não copiadas de anotação.',
    'theme.anchors.raw': 'âncora',
    'theme.anchors.adjusted': 'token',
    'theme.roles.title': 'Papéis',
    'theme.roles.subtitle': 'o que cada token colore no código',

    'projects.title': 'Projetos',
    'projects.subtitle': 'Engenharia por trás dos temas',
    'projects.lead': 'Cada tema também é um projeto de software: uma fonte de cores, decisões de implementação e arquivos gerados. Veja como os repositórios organizam esse trabalho.',
    'projects.visit': 'Ver no GitHub',
    'projects.details': 'Conhecer o projeto',
    'projects.challenge': 'O desafio',
    'projects.approach': 'A implementação',
    'projects.result': 'O resultado',
    'support.cta': 'Suporte',
    'support.title': 'Instalação e suporte',
    'support.lead': 'O guia explica o que cada extensão faz, como instalar, trocar de variante e ajustar cores. Problemas e sugestões são tratados nas issues do repositório de cada tema.',
    'support.link': 'Relatar um problema',

    'about.title': 'Sobre',
    'about.subtitle': 'Quem publica e o que você encontra aqui',
    'about.links': 'Canais oficiais',

    'notfound.title': 'Página não encontrada',
    'notfound.lead': 'Não há uma página neste endereço.',
    'notfound.back': 'Voltar ao início',

    'footer.built': 'Feito por muowl · código aberto no GitHub',
    'flavor.label': 'Variante',
    'lang.label': 'Idioma',
  },
  en: {
    'nav.home': 'Home',
    'nav.label': 'Main navigation',
    'nav.themes': 'Themes',
    'nav.extensions': 'Extensions',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.skip': 'Skip to content',

    'home.title': 'muowl — colour themes for VS Code',
    'home.lead': 'A near-black VS Code theme that uses little colour, and always with the same meaning. Red marks control flow and tags; the other reserved words stay grey. Free and open source, like every muowl theme.',
    'home.description': 'muowl publishes free, open source colour themes for VS Code. Meet Cadenza, a near-black theme that keeps red for control flow, and the other palettes.',
    'home.cta.install': 'Install from the Marketplace',
    'home.cta.theme': 'Explore Cadenza',
    'cadenza.solo': 'Isolate a colour',
    'cadenza.solo.all': 'All colours',
    'cadenza.code': 'Code sample',
    'cadenza.note': 'A sample from the theme repository, in Cadenza’s syntax colours. In the Chandelier variant, bronze replaces red, which is kept for errors only.',
    'home.cta.guide': 'How to install and use',
    'screenshot.open': 'Open full screenshot',
    'home.themes.title': 'Other muowl themes',
    'home.themes.subtitle': 'The same code sample in each palette.',
    'home.projects.title': 'Projects',
    'home.projects.subtitle': 'Behind the colours',
    'home.projects.lead': 'Shared palettes, generated files and contrast checks. Explore the technical decisions behind the themes.',
    'home.all.themes': 'All themes',
    'home.all.projects': 'Explore the projects',

    'themes.title': 'Themes',
    'themes.subtitle': 'Cadenza, Vesperveil, Cinder and Carmilla for VS Code',
    'themes.lead':
      'Each theme has its own palette. The pages below show the colours, code examples and installation links.',
    'themes.view': 'View the theme',
    'themes.tokens': 'tokens',
    'themes.flavors': 'variants',

    'theme.install': 'Open in VS Code Marketplace',
    'theme.install.title': 'Install',
    'theme.install.cta': 'How to install',
    'theme.preview': 'View in the editor',
    'theme.install.steps': 'Install the extension, then open “Preferences: Color Theme” in the VS Code Command Palette to choose the theme.',
    'theme.install.variants': 'Options in the theme list',
    'theme.install.terminal': 'From the terminal',
    'theme.openvsx': 'Open VSX',
    'theme.download': 'Download VSIX',
    'theme.download.hint': 'To install the package, use “Extensions: Install from VSIX…” in VS Code.',
    'theme.github': 'View on GitHub',
    'theme.palette.title': 'The palette',
    'theme.palette.subtitle': 'Carmilla’s thirteen colours and their uses',
    'theme.editor.title': 'In the editor',
    'theme.editor.subtitle': 'a TypeScript preview using the theme’s syntax rules',
    'theme.carmilla.release': 'Version 1.8.0 aligns colours across Rust, Java, C, C++, C#, Python and TypeScript: each role keeps the same colour in every language, including when the language server starts.',
    'theme.vesperveil.editor.title': 'Syntax colours.',
    'theme.vesperveil.editor.lead': 'Richer rose keywords, warm golden functions, lavender types and green strings. Variables use ivory and comments are italic.',
    'theme.cinder.editor.title': 'Coral, gold and patina green.',
    'theme.cinder.editor.lead': 'The background is warm charcoal and variables use neutral tones. Keywords are coral, functions gold and strings patina green.',
    'theme.cinder.palette.title': 'Cinder’s colours.',
    'theme.contrast.title': 'Palette contrast.',
    'theme.anatomy.title': 'Syntax colours',
    'theme.anatomy.subtitle': 'the colour used for each code element',
    'theme.flavors.title': 'Variants',
    'theme.flavors.subtitle': 'compare the palettes and select a variant',
    'theme.flavors.lead': 'Carmilla uses rosé wine and carmine; Amethyst combines violet and orchid purple; Moonstone brings sky blue over slate. Cream text, mauve comments and the remaining syntax colours are shared. Select a variant to compare the palette and code.',
    'theme.flavors.active': 'active',
    'theme.back': 'All themes',
    'theme.wip': 'work in progress',
    'theme.wip.note':
      'Not on the Marketplace yet. The palette is settled and the code is open — you can install it from source.',
    'theme.anchors.title': 'From the character to the screen',
    'theme.anchors.subtitle': 'the raw colour and the one that survived contrast',
    'theme.anchors.lead':
      'The anchors are colours taken straight from the art. Almost none of them pass contrast over the editor background — so each was lifted until it did, keeping its hue. The ratios below are computed against that background, not copied from a note.',
    'theme.anchors.raw': 'anchor',
    'theme.anchors.adjusted': 'token',
    'theme.roles.title': 'Roles',
    'theme.roles.subtitle': 'what each token colours in code',

    'projects.title': 'Projects',
    'projects.subtitle': 'The engineering behind the themes',
    'projects.lead': 'Each theme is also a software project: a colour source, implementation decisions and generated files. See how the repositories organize that work.',
    'projects.visit': 'View on GitHub',
    'projects.details': 'Explore the project',
    'projects.challenge': 'The challenge',
    'projects.approach': 'The implementation',
    'projects.result': 'The result',
    'support.cta': 'Support',
    'support.title': 'Setup and support',
    'support.lead': 'The guide explains what each extension does and how to install it, switch variants and adjust colours. Problems and suggestions are handled in each theme’s repository issues.',
    'support.link': 'Report a problem',

    'about.title': 'About',
    'about.subtitle': 'Who publishes these themes and what you will find here',
    'about.links': 'Official channels',

    'notfound.title': 'Page not found',
    'notfound.lead': 'There is no page at this address.',
    'notfound.back': 'Back to the start',

    'footer.built': 'Made by muowl · open source on GitHub',
    'flavor.label': 'Variant',
    'lang.label': 'Language',
  },
} as const;

export type UiKey = keyof (typeof ui)['pt'];

export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return (ui[lang] as Record<UiKey, string>)[key] ?? (ui[defaultLang] as Record<UiKey, string>)[key];
  };
}
