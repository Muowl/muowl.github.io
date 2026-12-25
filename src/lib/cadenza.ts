/**
 * Leitura da paleta Cadenza a partir do YAML machine-readable.
 *
 * `src/data/cadenza.palette.yaml` é uma cópia byte-a-byte de `palette/cadenza.yaml`
 * no repo Muowl/cadenza, atualizada por `npm run sync:palette`. Chandelier é um
 * overlay — só o que muda —, mesclado aqui como `loadPaletteVariant` faz no tema.
 *
 * O Cadenza também é a paleta do próprio site: ver `studio.ts`.
 */
import { load } from 'js-yaml';
import rawBase from '../data/cadenza.palette.yaml?raw';
import rawChandelier from '../data/cadenza-chandelier.palette.yaml?raw';
import { contrastRatio, formatRatio } from './contrast';
import { rgbTriplet } from './palette';

interface CadenzaFile {
  meta: { name: string; slug: string };
  palette: Record<string, string>;
  roles: { syntax: Record<string, string>; ui: Record<string, string> };
}

interface CadenzaOverlay {
  meta: CadenzaFile['meta'];
  palette?: Record<string, string>;
  roles?: Partial<CadenzaFile['roles']>;
}

export type CadenzaVariant = 'base' | 'chandelier';

const base = load(rawBase) as CadenzaFile;
const overlay = load(rawChandelier) as CadenzaOverlay;

const files: Record<CadenzaVariant, CadenzaFile> = {
  base,
  chandelier: {
    meta: overlay.meta,
    palette: { ...base.palette, ...overlay.palette },
    roles: {
      syntax: { ...base.roles.syntax, ...overlay.roles?.syntax },
      ui: { ...base.roles.ui, ...overlay.roles?.ui },
    },
  },
};

export const palette = base.palette;

export const variants = (['base', 'chandelier'] as const).map((id) => ({
  id,
  name: files[id].meta.name,
}));

/** Cor final de um papel de sintaxe. */
export function syntax(role: string, id: CadenzaVariant = 'base'): string {
  const file = files[id];
  return file.palette[file.roles.syntax[role]];
}

/** Cor-assinatura: escarlate na base, bronze no Chandelier. */
export function accent(id: CadenzaVariant = 'base'): string {
  const file = files[id];
  return file.palette[file.roles.ui.accent];
}

/**
 * Variáveis de uma variante: o vocabulário de superfícies do site, os papéis de
 * sintaxe (`--syn-*`) e a borda fina que separa os painéis no tema.
 */
function varsFor(id: CadenzaVariant): string {
  const p = files[id].palette;
  const site: Record<string, string> = {
    crypt: p.bg0, boudoir: p.bg1, velvet: p.bg1, raised: p.bg2, hairline: p.bg3,
    selection: p.selection, pearl: p.fg0, 'ash-mauve': p.fg1, muted: p.muted,
    carmine: accent(id), 'carmine-hover': p.fg0, wisteria: p.lilac,
    absinthe: p.success, champagne: p.gold, verdigris: p.jade,
  };
  const siteVars = Object.entries(site).map(([k, v]) => `--${k}:${v};--${k}-rgb:${rgbTriplet(v)};`);
  const roleVars = Object.keys(files[id].roles.syntax).map((role) => `--syn-${role}:${syntax(role, id)};`);
  return [...siteVars, ...roleVars].join('');
}

/**
 * A troca de variante é só CSS: marcar o rádio `value="chandelier"` de
 * `CadenzaEditor` repinta a página inteira, sem JavaScript.
 */
export function cadenzaSiteCss(): string {
  return `:root {${varsFor('base')}} :root:has(input[data-cadenza-variant][value="chandelier"]:checked) {${varsFor('chandelier')}}`;
}

type Text = { pt: string; en: string };

/** As cinco cores de sintaxe, na ordem em que o editor as oferece para isolar. */
export const voices: { id: string; role: string; label: Text; sample: string }[] = [
  { id: 'control', role: 'keyword', label: { pt: 'Fluxo de controle e tags', en: 'Control flow and tags' }, sample: 'if  return  <section>' },
  { id: 'string', role: 'string', label: { pt: 'Strings', en: 'Strings' }, sample: '"react"  "silence"' },
  { id: 'function', role: 'function', label: { pt: 'Funções e atributos', en: 'Functions and attributes' }, sample: 'Encore()  onClick' },
  { id: 'type', role: 'type', label: { pt: 'Tipos e componentes', en: 'Types and components' }, sample: 'EncoreProps  <Button>' },
  { id: 'number', role: 'number', label: { pt: 'Números e constantes', en: 'Numbers and constants' }, sample: '3  null  ${ }' },
];

const SWATCHES: { token: string; use: Text }[] = [
  { token: 'accent', use: { pt: 'Fluxo de controle, tags, cursor e aba ativa', en: 'Control flow, tags, cursor and active tab' } },
  { token: 'gold', use: { pt: 'Strings', en: 'Strings' } },
  { token: 'jade', use: { pt: 'Funções e atributos', en: 'Functions and attributes' } },
  { token: 'lilac', use: { pt: 'Tipos, classes e componentes', en: 'Types, classes and components' } },
  { token: 'orchid', use: { pt: 'Números, constantes e decoradores', en: 'Numbers, constants and decorators' } },
  { token: 'fg0', use: { pt: 'Texto principal e variáveis', en: 'Primary text and variables' } },
  { token: 'fg1', use: { pt: 'Pontuação, declarações e modificadores', en: 'Punctuation, declarations and modifiers' } },
  { token: 'muted', use: { pt: 'Comentários e números de linha', en: 'Comments and line numbers' } },
];

/** Paleta com contraste medido sobre o fundo do editor de cada variante. */
export function swatches(id: CadenzaVariant) {
  const { palette: p, roles } = files[id];
  return SWATCHES.map(({ token, use }) => {
    const name = token === 'accent' ? roles.ui.accent : token;
    return { name, hex: p[name], use, ratio: formatRatio(contrastRatio(p[name], p.bg0)) };
  });
}
