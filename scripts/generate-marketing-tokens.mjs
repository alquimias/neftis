// Writes the `marketing-tokens` item in registry.json from the marketing
// layer in app/globals.css. Same contract as generate-reveal.mjs and
// generate-type-scale.mjs: the CSS is the one source, and this keeps the
// shipped registry from drifting away from what the site renders.
//
// Edit app/globals.css, then run `npm run registry:build`.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const CSS = join(root, 'app', 'globals.css');
const REGISTRY = join(root, 'registry.json');

const START = '/* ── Marketing layer ';
const END = '  --shadow-marketing: var(--marketing-shadow);\n}\n';

const ITEM = {
  name: 'marketing-tokens',
  type: 'registry:item',
  title: 'Marketing tokens',
  description:
    'The theme a landing page reads: surfaces, 3 text steps, 2 line weights, the brand as fill and as ink, red and green for state, a 16-role type scale from an 84px headline down to a 10px placeholder label, and the measure, shape and control heights a marketing page needs. Every color derives from the brand seeds, which it ships too, so changing them repaints it.',
  registryDependencies: ['tokens'],
  // The roles as class strings too. The text-marketing-<role> utilities
  // below are correct in a class attribute but not inside cn(), where stock
  // tailwind-merge cannot tell a size from a color and drops one of them.
  files: [
    {
      path: 'registry/default/lib/marketing-type.ts',
      type: 'registry:lib',
      target: 'lib/marketing-type.ts',
    },
  ],
  categories: ['theme'],
};

/** The marketing section of globals.css, with its comments stripped: a
 *  declaration quoted inside a comment must never reach the output. */
function section() {
  const css = readFileSync(CSS, 'utf8');
  const start = css.indexOf(START);
  if (start === -1) throw new Error(`${CSS}: no marketing layer (looked for "${START}")`);
  const end = css.indexOf(END, start);
  if (end === -1) throw new Error(`${CSS}: marketing layer has no end (looked for the @theme block)`);
  return css.slice(start, end + END.length).replace(/\/\*[\s\S]*?\*\//g, '');
}

/** The body of the first block whose header matches, balanced on braces so a
 *  nested rule does not end it early. */
function body(src, header) {
  const at = src.indexOf(header);
  if (at === -1) throw new Error(`no block found for "${header}"`);
  const open = src.indexOf('{', at);
  let depth = 0;
  for (let i = open; i < src.length; i += 1) {
    if (src[i] === '{') depth += 1;
    else if (src[i] === '}') {
      depth -= 1;
      if (depth === 0) return src.slice(open + 1, i);
    }
  }
  throw new Error(`unbalanced braces after "${header}"`);
}

/** Custom-property declarations in a block body, keyed without the leading
 *  `--`, which is the shape cssVars takes. Split at depth 0, so a
 *  multi-line light-dark() or color-mix() survives whole. */
function declarations(src) {
  const out = {};
  let buffer = '';
  let depth = 0;
  const parts = [];
  for (const ch of src) {
    if (ch === '(') depth += 1;
    else if (ch === ')') depth -= 1;
    if (ch === ';' && depth === 0) {
      parts.push(buffer);
      buffer = '';
    } else {
      buffer += ch;
    }
  }
  for (const part of parts) {
    const at = part.indexOf(':');
    if (at === -1) continue;
    const name = part.slice(0, at).trim();
    if (!name.startsWith('--')) continue;
    out[name.slice(2)] = part.slice(at + 1).split(/\s+/).filter(Boolean).join(' ');
  }
  return out;
}

const src = section();

// The layer above only derives: the brand seeds it reads live at the top of
// globals.css, as do the color-brand-* keys the login screen paints with. No
// stock theme has either, so without them an installer gets no color at all.
const all = readFileSync(CSS, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const brand = (vars) =>
  Object.fromEntries(Object.entries(vars).filter(([name]) => /^(color-)?brand-/.test(name)));
const seeds = brand(declarations(body(all, ':root {')));
const seedKeys = brand(declarations(body(all, '@theme inline {')));
if (!seeds['brand-soft'] || !seedKeys['color-brand-soft'])
  throw new Error(`${CSS}: no brand seeds in the first :root and @theme blocks`);

// State green, which a stock theme lacks too (--destructive it has). The same
// pair success-check ships.
const success = declarations(body(all, ':root,\n.light,\n.dark {'))['seed-success'];
const [, successLight, successDark] = success?.match(/^light-dark\((#\w+), (#\w+)\)$/) ?? [];
if (!successLight) throw new Error(`${CSS}: --seed-success is not a light-dark() pair`);

const light = {
  ...seeds,
  success: successLight,
  ...declarations(body(src, ':root,\n.light,\n.dark {')),
  ...declarations(body(src, ':root {')),
};
const theme = { ...seedKeys, ...declarations(body(src, '@theme inline {')) };

// The one token that cannot ride light-dark(): a shadow list is comma
// separated, so it switches per theme instead. Both recipes ship in `light`;
// `dark` only re-points the name.
const dark = { success: successDark, 'marketing-shadow': light['marketing-shadow-dark'] };

const css = {};
for (const [, name, rules] of src.matchAll(/@utility ([\w-]+) \{([\s\S]*?)\n\}/g)) {
  const declared = {};
  for (const rule of rules.split(';')) {
    const at = rule.indexOf(':');
    if (at === -1) continue;
    declared[rule.slice(0, at).trim()] = rule
      .slice(at + 1)
      .split(/\s+/)
      .filter(Boolean)
      .join(' ');
  }
  css[`@utility ${name}`] = declared;
}

const item = { ...ITEM, cssVars: { theme, light, dark }, css };

const registry = JSON.parse(readFileSync(REGISTRY, 'utf8'));
const at = registry.items.findIndex((entry) => entry.name === ITEM.name);
if (at === -1) registry.items.push(item);
else registry.items[at] = item;
writeFileSync(REGISTRY, `${JSON.stringify(registry, null, 2)}\n`);

console.log(
  `marketing-tokens: ${Object.keys(light).length} vars, ${Object.keys(theme).length} theme keys, ${Object.keys(css).length} utilities`,
);
