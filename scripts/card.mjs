// Card chrome, text grid and link buttons shared by hero.mjs, projects.mjs and wakatime.mjs.
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';

export const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono","DejaVu Sans Mono",monospace';

export const palettes = {
  dark: { card: '#161b22', border: '#30363d', key: '#c4a7f5', value: '#e6edf3', dim: '#56606b', rule: '#6b5a91', hair: '#a184dc' },
  light: { card: '#f6f8fa', border: '#d1d9e0', key: '#6b3fb5', value: '#1f2328', dim: '#a5afba', rule: '#b3a0d6', hair: '#5f3f9c' },
};

export const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const num = (n) => +n.toFixed(2);

// A run of characters pinned to the grid, so columns hold with any fallback font.
export function run(x, y, cw, s, cls) {
  const lead = s.length - s.trimStart().length;
  const t = s.trim();
  if (!t) return '';
  return `<text x="${num(x + lead * cw)}" y="${num(y)}" textLength="${num(t.length * cw)}" lengthAdjust="spacingAndGlyphs" class="${cls}">${esc(t)}</text>`;
}

// One layer of an ASCII drawing, starting `top` rows below `y`.
export const art = (rows, x, y, cw, step, cls, top = 0) =>
  rows.map((s, i) => run(x, y + (top + i) * step, cw, s, `art ${cls}`));

// A dotted leader row as lines of [column, text, class] runs; a value that does not fit drops to its own line.
export function leader(key, value, cols) {
  const used = key.length + 3; // ". key:"
  const inline = used + value.length + 4 <= cols; // space, two dots, space
  const dots = cols - used - 1 - (inline ? value.length + 1 : 0);
  const head = [[0, '.', 'dim'], [2, key, 'key'], [used - 1, ':', 'value'], [used + 1, '.'.repeat(dots), 'dim']];
  const tail = [cols - value.length, value, 'value'];
  assert(value.length <= cols, `${key} does not fit in ${cols} columns`);
  return inline ? [[...head, tail]] : [head, [tail]];
}

// Lines are {title} rules or lists of runs; an empty list is a blank line.
export function column(lines, x, y, cw, step, cols) {
  return lines.flatMap((line, i) => {
    const base = y + i * step;
    if (!line.title) return line.map(([col, s, cls]) => run(x + col * cw, base, cw, s, cls));
    const from = x + (line.title.length + 1) * cw;
    return [
      run(x, base, cw, line.title, 'value title'),
      `<path d="M${num(from)} ${num(base - 4.5)}H${num(x + cols * cw)}" class="rule"/>`,
    ];
  });
}

export function card({ width, height, font, artFont = font, title, desc, body }, c) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="t d" xml:space="preserve">
<title id="t">${esc(title)}</title>
<desc id="d">${esc(desc)}</desc>
<style>
text{font-family:${MONO};font-size:${font}px;white-space:pre}
.art{font-size:${artFont}px}
.key{fill:${c.key}}
.value{fill:${c.value}}
.dim{fill:${c.dim}}
.hair{fill:${c.hair}}
.title{font-weight:700}
.rule{fill:none;stroke:${c.rule};stroke-width:1.5}
</style>
<rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="15" fill="${c.card}" stroke="${c.border}"/>
${body.filter(Boolean).join('\n')}
</svg>
`;
}

export const stroke = (d) => `<path d="${d}" class="line"/>`;
export const solid = (d) => `<path d="${d}" class="key"/>`;

export function button(label, icon, c) {
  const cw = 7.8, height = 36, width = Math.ceil(46 + label.length * cw);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${label}">
<style>
text{font-family:${MONO};font-size:13px;font-weight:600}
.key{fill:${c.key}}
.value{fill:${c.value}}
.line{fill:none;stroke:${c.key};stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
</style>
<rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="8" fill="${c.card}" stroke="${c.border}"/>
<g transform="translate(12 10) scale(0.6667)">${icon}</g>
${run(36, 22.5, cw, label, 'value')}
</svg>
`;
}

// Writes profile/<name>-dark.svg and profile/<name>-light.svg.
export function save(name, draw) {
  const out = new URL('../profile/', import.meta.url);
  mkdirSync(out, { recursive: true });
  for (const [theme, colors] of Object.entries(palettes)) {
    const file = draw(colors);
    assert(Buffer.byteLength(file) < 40_000, `${name}-${theme}.svg is over 40 KB`);
    writeFileSync(new URL(`${name}-${theme}.svg`, out), file);
  }
}
