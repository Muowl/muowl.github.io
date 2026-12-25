/**
 * Sincroniza as paletas a partir dos repos dos temas.
 *
 * O site não guarda cores próprias: cada arquivo em src/data/ é uma cópia
 * byte-a-byte da fonte da verdade no repo do tema. As cópias são commitadas de
 * propósito — assim o build é determinístico e offline, e qualquer mudança de cor
 * aparece como diff no git em vez de escorregar em silêncio.
 *
 *   npm run sync:palette            → busca todas e reescreve as cópias
 *   npm run sync:palette -- --check → só verifica se estão em dia (exit 1 se não)
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// O Carmilla pode estar em PR: a vitrine acompanha uma revisão concreta.
const carmillaSource = JSON.parse(await readFile(new URL('../src/data/carmilla.source.json', import.meta.url), 'utf8'));

/** Uma entrada por tema. O formato do arquivo é escolha de cada repo. */
const SOURCES = [
  // O Cadenza também dá as cores do próprio site (src/lib/studio.ts).
  {
    theme: 'cadenza',
    url: 'https://raw.githubusercontent.com/Muowl/cadenza/main/palette/cadenza.yaml',
    target: '../src/data/cadenza.palette.yaml',
  },
  // Overlay da variante: só o que muda. O loader mescla com a base.
  {
    theme: 'cadenza-chandelier',
    url: 'https://raw.githubusercontent.com/Muowl/cadenza/main/palette/cadenza-chandelier.yaml',
    target: '../src/data/cadenza-chandelier.palette.yaml',
  },
  {
    theme: 'vesperveil',
    url: 'https://raw.githubusercontent.com/Muowl/vesperveil/main/src/palette.json',
    target: '../src/data/vesperveil.palette.json',
  },
  ...['foundation', 'semantic', 'syntax'].map((layer) => ({
    theme: `cinder-${layer}`,
    url: `https://raw.githubusercontent.com/Muowl/cinder/main/tokens/cinder.${layer}.json`,
    target: `../src/data/cinder.${layer}.json`,
  })),
  {
    theme: 'carmilla',
    url: `https://raw.githubusercontent.com/Muowl/carmilla/${carmillaSource.revision}/palette/carmilla.toml`,
    target: '../src/data/carmilla.palette.toml',
  },
  {
    theme: 'carmilla-preview',
    url: `https://raw.githubusercontent.com/Muowl/carmilla/${carmillaSource.revision}/docs/preview.tokens.json`,
    target: '../src/data/carmilla.preview.tokens.json',
  },
  {
    theme: 'papilio',
    url: 'https://raw.githubusercontent.com/Muowl/papilio-theme/main/palette/papilio.yaml',
    target: '../src/data/papilio.palette.yaml',
  },
  // Overlay da variante: só os tokens que mudam. O loader mescla com a base.
  {
    theme: 'papilio-blood-blossom',
    url: 'https://raw.githubusercontent.com/Muowl/papilio-theme/main/palette/papilio-blood-blossom.yaml',
    target: '../src/data/papilio-blood-blossom.palette.yaml',
  },
];

const checkOnly = process.argv.includes('--check');
const onlyTheme = process.argv.find(arg => arg.startsWith('--theme='))?.slice('--theme='.length);
let stale = 0;
let failed = 0;

for (const { theme, url, target } of SOURCES.filter(source => !onlyTheme || source.theme === onlyTheme || source.theme.startsWith(`${onlyTheme}-`))) {
  const path = fileURLToPath(new URL(target, import.meta.url));

  let upstream;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    upstream = await res.text();
  } catch (err) {
    console.error(`✗ ${theme}: não consegui ler a paleta — ${err.message}`);
    failed++;
    continue;
  }

  let current = '';
  try {
    current = await readFile(path, 'utf8');
  } catch {
    // primeira execução — segue e escreve
  }

  if (current.replaceAll('\r\n', '\n') === upstream.replaceAll('\r\n', '\n')) {
    console.log(`✓ ${theme}: em dia`);
    continue;
  }

  if (checkOnly) {
    console.error(`✗ ${theme}: desatualizada — rode \`npm run sync:palette\``);
    stale++;
    continue;
  }

  await writeFile(path, upstream, 'utf8');
  console.log(`✓ ${theme}: atualizada — confira o diff antes de commitar`);
}

if (failed) process.exit(1);
if (stale) process.exit(1);
