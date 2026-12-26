// Palettes, text and link buttons shared by hero.mjs and wakatime.mjs.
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
