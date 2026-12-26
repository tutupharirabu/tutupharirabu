// Writes the profile README hero and its link buttons: node scripts/hero.mjs
import { art, button, card, column, leader, save, solid, stroke } from './card.mjs';

const sections = [
  ['irfan@tutupharirabu', [
    ['Name', 'Irfan Zharauri'],
    ['Alias', 'Zara'],
    ['Role', 'Full-Stack Developer'],
    ['Focus', 'Product Engineering'],
    ['Based', 'Bandung, Indonesia'],
  ]],
  ['- Stack', [
    ['Backend', 'PHP, Laravel, Laravel Reverb'],
    ['Frontend', 'Nuxt, Astro, Svelte, Tailwind, Three.js'],
    ['Data', 'PostgreSQL, Redis'],
    ['Infra', 'Docker, Cloudflare'],
  ]],
  ['- Projects', [
    ['Tandurasa', '3D flower garden'],
    ['Stellar.Express', 'Birthdays in NASA photos'],
    ['NyuwunSewu', 'API security, 3rd place FYEP'],
  ]],
  ['- Contact', [
    ['Web', 'zara.is-a.dev'],
    ['Email', 'hello@irfanzharauri.com'],
    ['LinkedIn', 'irfan-zharauri'],
    ['X', 'tutupharirabu'],
  ]],
];

// Portrait of the GitHub avatar, converted once and touched up by hand.
// Two layers on one character grid so the hair can carry its own tone.
const COLS = 41;
const HAIR = [
  "           _@@@@@@@@@@_ _a@@@@@@a_",
  "         a@@@@@@@@@@@@@@@@@@@@@@@@@@_",
  "        a@@@@     @@@@@@@@@@@@@@@@@@@L",
  "        @@@   @@@@@@@@@@@@    @@@@@@@@",
  "    _@@@@@  @@@@@@@@@@@@@@@@@   @@@@@@L",
  "   @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@",
  "  @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@L",
  "  @@@@@@@@@@@@@@@@@@@@@@@@@@@P\"@@@@@@@@@",
  "  @@@@@@@@@@@\"7MM@@@@@@@MM\"`   @@@@@@@@@",
  "  J@@@@@@@@M\"                  J@@@@@@@\"",
  "   @@@@@@\"                      \"@@@@@",
  "   @@@@@                         @@@@\"",
  "    @@@\"                          \"@@\"",
];
const FACE_TOP = 11;
const FACE = [
  "           a@@@@a       a@@@@a",
  " _a                                   a_",
  " @\" _        @@     \\     @@        _ \"@",
  " @ `\\        @@      \\    @@        /' @",
  " @_                __/                _@",
  "  \"Ma@    ///               ///    @aM\"",
  "      8_        @@@@@@@@@        _8",
  "       0_       7@@\"\"\"@@P       _0",
  "        M&_      \"@aaa@\"      _&M",
  "          `M&a_           _a&M'",
  "             \"T@@@@aaa@@@@P\"",
  "     __aad@M  `\"\"\"\"\"\"\"\"\"\"\"'  M@baa__",
  "  _ad@\"\"`  \\@\\             /@/  '\"\"@ba_",
  "a@\"`       \\@\\_           _/@/       '\"@a",
  "|           `\\@&a_______a&@/'           |",
  "              `\"TT@@@@@TT\"'",
];

function portrait(x, y, cw, step) {
  return [...art(HAIR, x, y, cw, step, 'hair'), ...art(FACE, x, y, cw, step, 'value', FACE_TOP)];
}

// Lines of `cols` characters: {title} rules, blank gaps and leader rows.
function info(cols) {
  return sections.flatMap(([title, rows], i) => [
    ...(i ? [[]] : []),
    { title },
    ...rows.flatMap(([key, value]) => leader(key, value, cols)),
  ]);
}

function desktop() {
  const font = 14, cw = 8.4, step = 20, cols = 54;
  const artCw = 9.4, pad = 22, gap = 24, top = 34;
  const lines = info(cols);
  const bottom = top + (lines.length - 1) * step;
  const artRows = FACE_TOP + FACE.length;
  const textX = pad + COLS * artCw + gap;
  return {
    width: Math.ceil(textX + cols * cw + pad),
    height: bottom + 24,
    font,
    artFont: 15,
    body: [
      // Portrait shares the first and last baseline with the text column.
      ...portrait(pad, top, artCw, (bottom - top) / (artRows - 1)),
      ...column(lines, textX, top, cw, step, cols),
    ],
  };
}

function mobile() {
  const font = 13, cw = 7.45, step = 18, cols = 43;
  const artCw = 7.8, pad = 15, top = 28, artStep = 14;
  const lines = info(cols);
  const artBottom = top + (FACE_TOP + FACE.length - 1) * artStep;
  const textTop = artBottom + 40;
  const width = Math.ceil(cols * cw + 2 * pad);
  return {
    width,
    height: textTop + (lines.length - 1) * step + 20,
    font,
    artFont: font,
    body: [...portrait((width - COLS * artCw) / 2, top, artCw, artStep), ...column(lines, pad, textTop, cw, step, cols)],
  };
}

const description = sections
  .map(([title, rows]) => `${title.replace('- ', '')}. ${rows.map(([k, v]) => `${k}: ${v}`).join('. ')}.`)
  .join(' ');

// Link buttons under the card. Icons are drawn on a 24px grid.
const links = {
  Portfolio: stroke('M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M2 12h20M12 2c5.5 5.5 5.5 14.5 0 20c-5.5-5.5-5.5-14.5 0-20'),
  LinkedIn: solid('M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'),
  X: solid('M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'),
  Email: stroke('M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M2.5 6.5L12 13l9.5-6.5'),
};

for (const [label, icon] of Object.entries(links)) {
  save(`link-${label.toLowerCase()}`, (colors) => button(label, icon, colors));
}
for (const [name, layout] of [['hero', desktop()], ['hero-mobile', mobile()]]) {
  save(name, (colors) => card({
    ...layout,
    title: 'Irfan Zharauri, Full-Stack Developer',
    desc: `ASCII portrait beside a profile card. ${description}`,
  }, colors));
}
