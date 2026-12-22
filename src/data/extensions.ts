/**
 * Extensões publicadas no VS Code Marketplace, para o guia em
 * `src/pages/[lang]/extensions/index.astro`. As que têm vitrine herdam versão,
 * links e resumo de `themes.ts`; as demais trazem os próprios dados.
 *
 * `variants` repete os `label` de `contributes.themes` no manifesto da extensão:
 * é o nome exato que aparece em “Preferences: Color Theme”.
 */
import { themeBySlug } from './themes';

type Text = { pt: string; en: string };

export interface ExtensionEntry {
  /** Identificador no Marketplace e no Open VSX: `publisher.nome`. */
  id: string;
  name: string;
  version: string;
  summary: Text;
  variants: { label: string; kind: 'dark' | 'light' }[];
  repo: string;
  /** Presente quando o tema tem vitrine em `/themes/<slug>/`. */
  themeSlug?: string;
  disclaimer?: Text;
}

const dark = (...labels: string[]) => labels.map((label) => ({ label, kind: 'dark' as const }));

function fromTheme(slug: string, id: string, variants: ExtensionEntry['variants']): ExtensionEntry {
  const theme = themeBySlug(slug)!;
  return {
    id,
    name: theme.name,
    version: theme.version,
    summary: theme.summary,
    variants,
    repo: theme.repo,
    themeSlug: slug,
    disclaimer: theme.disclaimer,
  };
}

export const extensions: ExtensionEntry[] = [
  fromTheme('vesperveil', 'muowl.vesperveil', dark('Vesperveil Dark')),
  fromTheme('cinder', 'muowl.cinder-warm-theme', dark('Cinder')),
  fromTheme('carmilla', 'muowl.carmilla', dark('Carmilla', 'Carmilla Amethyst', 'Carmilla Moonstone')),
  {
    id: 'muowl.velune',
    name: 'Velune',
    version: '0.3.0',
    summary: {
      pt: 'Tema escuro com fundos índigo-noite e sintaxe viva: violeta nas palavras-chave, rosa nos tipos e azul-pervinca nas funções. Variáveis e texto ficam em tons neutros.',
      en: 'A dark theme with night-indigo backgrounds and vivid syntax: violet keywords, rose types and periwinkle functions. Variables and text stay neutral.',
    },
    variants: dark('Velune Dark'),
    repo: 'https://github.com/Muowl/velune',
    disclaimer: {
      pt: 'Projeto de fã, sem vínculo com a HoYoverse. Paleta inspirada em Evernight (Honkai: Star Rail).',
      en: 'A fan-made project, unaffiliated with HoYoverse. Palette inspired by Evernight (Honkai: Star Rail).',
    },
  },
  {
    id: 'muowl.cadenza-theme',
    name: 'Cadenza',
    version: '0.2.0',
    summary: {
      pt: 'Tema quase preto e contido. Escarlate marca o fluxo de controle, ouro as strings, jade as funções e lilás os tipos. A variante Chandelier troca o escarlate por bronze e reserva o vermelho para erros.',
      en: 'A restrained near-black theme. Scarlet marks control flow, gold strings, jade functions and lilac types. The Chandelier variant swaps scarlet for bronze and keeps red for errors.',
    },
    variants: dark('Cadenza', 'Cadenza Chandelier'),
    repo: 'https://github.com/Muowl/cadenza',
    disclaimer: {
      pt: 'Projeto de fã, sem vínculo com a HoYoverse. Paleta inspirada em Astra Yao (Zenless Zone Zero).',
      en: 'A fan-made project, unaffiliated with HoYoverse. Palette inspired by Astra Yao (Zenless Zone Zero).',
    },
  },
  {
    id: 'muowl.femme-theme',
    name: 'Femme',
    version: '0.1.2',
    summary: {
      pt: 'Um tema escuro e um claro, com superfícies planas e divisórias finas. Rosa é o único destaque da interface; vermelho marca as palavras-chave e verde as strings.',
      en: 'One dark and one light theme, with flat surfaces and thin dividers. Pink is the only interface accent; red marks keywords and green marks strings.',
    },
    variants: [
      { label: 'Femme', kind: 'dark' },
      { label: 'Femme Light', kind: 'light' },
    ],
    repo: 'https://github.com/Muowl/femme-theme',
    disclaimer: {
      pt: 'Projeto de fã, sem vínculo com a Alliance Arts. Paleta inspirada em Femme Soule (Drunken Goddess Reflux).',
      en: 'A fan-made project, unaffiliated with Alliance Arts. Palette inspired by Femme Soule (Drunken Goddess Reflux).',
    },
  },
];

export const marketplaceUrl = (id: string) => `https://marketplace.visualstudio.com/items?itemName=${id}`;
export const openVsxUrl = (id: string) => `https://open-vsx.org/extension/${id.replace('.', '/')}`;

export function extensionBySlug(slug: string): ExtensionEntry | undefined {
  return extensions.find((extension) => extension.themeSlug === slug);
}
