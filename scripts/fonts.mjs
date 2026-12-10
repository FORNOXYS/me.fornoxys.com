// Copies the CJK heading fonts from @fontsource into public/fonts/.
//
// Each CJK family ships ~110 KB of @font-face rules. Importing them as global
// CSS would put both on every page, so each one is served as its own
// stylesheet and linked only from the locale that needs it
// (see src/app/[lang]/layout.tsx).
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const WEIGHT = 600;
const FAMILIES = ['noto-serif-tc', 'noto-serif-jp'];

const outDir = join(root, 'public', 'fonts');
rmSync(outDir, { recursive: true, force: true });

for (const family of FAMILIES) {
  const pkg = join(root, 'node_modules', '@fontsource', family);
  const dest = join(outDir, family);
  mkdirSync(join(dest, 'files'), { recursive: true });

  const css = readFileSync(join(pkg, `${WEIGHT}.css`), 'utf8')
    // woff2 is supported everywhere this site targets; drop the woff fallback.
    .replace(/, url\([^)]+\.woff\) format\('woff'\)/g, '');
  writeFileSync(join(dest, `${WEIGHT}.css`), css);

  const suffix = `-${WEIGHT}-normal.woff2`;
  let count = 0;
  for (const file of readdirSync(join(pkg, 'files'))) {
    if (!file.endsWith(suffix)) continue;
    cpSync(join(pkg, 'files', file), join(dest, 'files', file));
    count += 1;
  }
  console.log(`fonts: ${family} ${WEIGHT} (${count} files)`);
}
