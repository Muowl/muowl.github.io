/**
 * Registro de temas. Adicionar um tema novo ao site é acrescentar uma entrada
 * aqui — a listagem, os cards da home e o sitemap seguem sozinhos. A página de
 * detalhe fica em `src/pages/[lang]/themes/<slug>.astro`.
 */
import { flavors, tokens } from '../lib/palette';
import { accent as cadenzaAccent, palette as cadenza, swatches as cadenzaSwatches, variants as cadenzaVariants } from '../lib/cadenza';
import { cinder, cinderSwatches } from '../lib/cinder';
import { vesperveil, vesperveilSwatches } from '../lib/vesperveil';
import {
  flavors as papilioFlavors,
  palette as papilioPalette,
  swatches as papilioSwatches,
} from '../lib/papilio';

export interface ThemeEntry {
  slug: string;
  name: string;
  /** Versão em destaque — espelha o manifesto do pacote no repo do tema. */
  version: string;
  tagline: { pt: string; en: string };
  summary: { pt: string; en: string };
  cardSummary?: { pt: string; en: string };
  repo: string;
  marketplace?: string;
  openVsx?: string;
  /** Pacote disponível para instalação manual a partir da página do tema. */
  download?: string;
  /** Ícone da família, quando o tema fornece um arquivo próprio. */
  icon?: string;
  tokenCount: number;
  tokenLabel?: { pt: string; en: string };
  flavorCount: number;
  /** Amostra de cores do card da listagem. */
  strip: string[];
  accent: string;
  /** `false` esconde os botões de instalar e liga o selo de "em construção". */
  published: boolean;
  /** `false` mantém o tema no catálogo interno, mas fora das páginas públicas. */
  listed?: boolean;
  pendingLabel?: { pt: string; en: string };
  pendingNote?: { pt: string; en: string };
  /** Aviso legal obrigatório na página, quando o tema é fan-made. */
  disclaimer?: { pt: string; en: string };
}

export const themes: ThemeEntry[] = [
  {
    slug: 'cadenza', name: 'Cadenza', version: '0.3.0',
    tagline: { pt: 'a orquestra para, o solista continua', en: 'the orchestra stops, the soloist plays on' },
    summary: {
      pt: 'Tema quase preto e contido. Escarlate marca o fluxo de controle, ouro as strings, jade as funções e lilás os tipos. A variante Chandelier troca o escarlate por bronze e reserva o vermelho para erros.',
      en: 'A restrained near-black theme. Scarlet marks control flow, gold strings, jade functions and lilac types. The Chandelier variant swaps scarlet for bronze and keeps red for errors.',
    },
    cardSummary: { pt: 'Quase preto e contido: vermelho só no fluxo de controle e nas tags. Inclui a variante Chandelier, em bronze.', en: 'Near-black and restrained: red only for control flow and tags. Includes the bronze Chandelier variant.' },
    repo: 'https://github.com/Muowl/cadenza',
    icon: '/themes/cadenza/icon.svg',
    marketplace: 'https://marketplace.visualstudio.com/items?itemName=muowl.cadenza-theme',
    openVsx: 'https://open-vsx.org/extension/muowl/cadenza-theme',
    tokenCount: cadenzaSwatches('base').length, flavorCount: cadenzaVariants.length,
    tokenLabel: { pt: 'cores em destaque', en: 'featured colours' },
    strip: [cadenza.bg0, cadenza.bg3, cadenza.scarlet, cadenza.gold, cadenza.jade, cadenza.lilac],
    accent: cadenzaAccent(), published: true,
    disclaimer: {
      pt: 'Projeto de fã, sem vínculo com a HoYoverse. Paleta inspirada em Astra Yao (Zenless Zone Zero); não inclui arte oficial.',
      en: 'A fan-made project, unaffiliated with HoYoverse. Palette inspired by Astra Yao (Zenless Zone Zero); no official artwork is included.',
    },
  },
  {
    slug: 'vesperveil', name: 'Vesperveil', version: '0.2.0',
    tagline: { pt: 'vinho, marfim e um véu de carmim', en: 'wine, ivory and a veil of carmine' },
    summary: {
      pt: 'Fundos vinho quase pretos, texto marfim e cores de sintaxe mais vivas. Rosa nas palavras-chave, dourado quente nas funções, lavanda nos tipos e verde nas strings, com comentários em itálico.',
      en: 'Near-black wine backgrounds, ivory text and richer syntax colours. Rose keywords, warm golden functions, lavender types and green strings, with italic comments.',
    },
    cardSummary: { pt: 'Fundos vinho e texto marfim. Rosa nas palavras-chave, dourado nas funções e lavanda nos tipos.', en: 'Wine backgrounds and ivory text. Rose keywords, golden functions and lavender types.' },
    repo: 'https://github.com/Muowl/vesperveil',
    marketplace: 'https://marketplace.visualstudio.com/items?itemName=muowl.vesperveil',
    openVsx: 'https://open-vsx.org/extension/muowl/vesperveil',
    download: '/themes/vesperveil/vesperveil-0.2.0.vsix',
    tokenCount: vesperveilSwatches.length, flavorCount: 1,
    tokenLabel: { pt: 'cores em destaque', en: 'featured colours' },
    strip: [vesperveil.deep, vesperveil.background, vesperveil.accent, vesperveil.function, vesperveil.type, vesperveil.string],
    accent: vesperveil.accent, published: true,
    disclaimer: {
      pt: 'Projeto independente, sem vínculo com a HoYoverse. Sutilmente inspirado na paleta da Ronova (Genshin Impact); não inclui arte oficial.',
      en: 'An independent project, unaffiliated with HoYoverse. Subtly inspired by Ronova’s palette (Genshin Impact); no official artwork is included.',
    },
  },
  {
    slug: 'cinder', name: 'Cinder', version: '0.3.2',
    tagline: { pt: 'carvão, brasa e espaço para pensar', en: 'charcoal, embers and room to think' },
    summary: {
      pt: 'Tema escuro para VS Code com fundo carvão e variáveis em tons neutros. Coral nas palavras-chave, ouro nas funções e verde-pátina nas strings.',
      en: 'A dark VS Code theme with charcoal backgrounds and neutral variables. Coral keywords, golden functions and patina-green strings.',
    },
    cardSummary: { pt: 'Carvão quente com variáveis neutras, palavras-chave em coral e strings verde-pátina.', en: 'Warm charcoal with neutral variables, coral keywords and patina-green strings.' },
    repo: 'https://github.com/Muowl/cinder',
    marketplace: 'https://marketplace.visualstudio.com/items?itemName=muowl.cinder-warm-theme',
    openVsx: 'https://open-vsx.org/extension/muowl/cinder-warm-theme',
    tokenCount: cinderSwatches.length, flavorCount: 1,
    tokenLabel: { pt: 'cores em destaque', en: 'featured colours' },
    strip: [cinder.deep, cinder.bg, cinder.accent, cinder.fn, cinder.string, cinder.type],
    accent: cinder.accent, published: true,
  },
  {
    slug: 'carmilla',
    name: 'Carmilla',
    version: '1.8.0',
    tagline: {
      pt: 'calor de cripta para noites de código',
      en: 'crypt warmth for nights of code',
    },
    summary: {
      pt: 'Três variantes para VS Code: vinho rosado, violeta e azul-ardósia. Texto creme, comentários malva e cores distintas para tipos, funções e strings. Compare Carmilla, Amethyst e Moonstone no exemplo de código.',
      en: 'Three VS Code variants: rosé wine, violet and slate blue. Cream text, mauve comments and distinct colours for types, functions and strings. Compare Carmilla, Amethyst and Moonstone in the code sample.',
    },
    cardSummary: { pt: 'Texto creme e três variantes: vinho rosado, violeta e azul-ardósia. Compare as cores no editor.', en: 'Cream text and three variants: rosé wine, violet and slate blue. Compare their editor colours.' },
    repo: 'https://github.com/Muowl/carmilla',
    icon: '/themes/carmilla/icon.png',
    download: '/themes/carmilla/carmilla-1.8.0.vsix',
    marketplace: 'https://marketplace.visualstudio.com/items?itemName=muowl.carmilla',
    openVsx: 'https://open-vsx.org/extension/muowl/carmilla',
    tokenCount: tokens('base').length,
    flavorCount: flavors().length,
    strip: flavors()[0].strip,
    accent: flavors()[0].accent,
    published: true,
  },
  {
    slug: 'papilio',
    name: 'Papilio',
    version: '0.2.0',
    tagline: {
      pt: 'marrom-avermelhado, carmesim e ouro antigo',
      en: 'deep red-brown, crimson and antique gold',
    },
    summary: {
      pt: 'Tema escuro a partir das cores de uma personagem: âncoras da arte, escada de luminosidade para daltonismo, e a variante Blood Blossom com mais sangue. Três gates (contraste, daltonismo, tokens) e export Base24.',
      en: 'A dark theme from a character’s colours: art anchors, a lightness ladder for colour blindness, and the Blood Blossom variant with more blood. Three gates (contrast, CVD, tokens) and a Base24 export.',
    },
    repo: 'https://github.com/Muowl/papilio-theme',
    marketplace: 'https://marketplace.visualstudio.com/items?itemName=muowl.papilio-theme',
    // Antes de adicionar um openVsx, confirme pela API
    // (https://open-vsx.org/api/muowl/<slug>): a página devolve 200 mesmo para
    // extensão inexistente, porque é uma SPA — dá falso positivo.
    openVsx: 'https://open-vsx.org/extension/muowl/papilio-theme',
    tokenCount: papilioSwatches().length,
    flavorCount: papilioFlavors().length,
    strip: [
      papilioPalette.bg0,
      papilioPalette.bg1,
      papilioPalette.bg2,
      papilioPalette.selection,
      papilioPalette.crimson,
      papilioPalette.gold,
    ],
    accent: papilioPalette.crimson.toUpperCase(),
    published: true,
    listed: false,
    disclaimer: {
      pt: 'Projeto de fã, sem vínculo com a HoYoverse. Inspirado na paleta da Hu Tao (Genshin Impact); todas as marcas pertencem aos seus donos.',
      en: 'A fan-made project, unaffiliated with HoYoverse. Inspired by Hu Tao’s palette (Genshin Impact); all trademarks belong to their owners.',
    },
  },
];

export const listedThemes = themes.filter((theme) => theme.listed !== false);

export function themeBySlug(slug: string): ThemeEntry | undefined {
  return themes.find((t) => t.slug === slug);
}
