// Writes the Selected Work cards and their buttons: node scripts/projects.mjs
import assert from 'node:assert/strict';
import { art, button, card, column, leader, save, solid, stroke } from './card.mjs';

// ASCII drawings in the portrait's two tones: purple mass, neutral linework.
const ART_COLS = 24;
const ART_ROWS = 11;

const FLOWER_PETALS = [
  "           /\\",
  "     |\\_  /@@\\  _/|",
  "     \\@@\\ \\@@/ /@@/",
  " ._   \\@@\\ \\/ /@@/   _.",
  " \\@@@=._\\     _.=@@@/",
  "  >@@@@@      @@@@@<",
  " /@@@=''/     ''=@@@\\",
  " ''   /@@/ /\\ \\@@\\   ''",
  "     /@@/ /@@\\ \\@@\\",
  "     |/`  \\@@/  `\\|",
  "           \\/",
];
const FLOWER_CENTRE = [
  "",
  "",
  "",
  "",
  "         .--./",
  "        (####)",
  "         '--'\\",
];
const TRAIN = [
  "          *",
  "        --@--        o O",
  "          *         o",
  " ________         \\___/",
  "|@@@@@@@@|         |@|",
  "|@@[  ]@@|   __    |@|",
  "|@@[__]@@|__(@@)___|@|_",
  "|@@@@@@@@|@@@@@@@@@@@@)",
  "|@@@@@@@@|@@@@@@@@@@@@|",
  "|________|____________|\\",
  " (O)(O)    (O)==(O)  \\\\\\",
];
const LETTER = [
  "                  |  / 1",
  "                  | /",
  " +--------------+ |/___",
  " |      @@      |",
  " |     @@@@     |",
  " |    @@@@@@    |",
  " |   @@@  @@@   |",
  " |  @@@@@@@@@@  |",
  " | @@@      @@@ |",
  " +--------------+",
  "   48px -> 60px",
];

// '@' is the mass, every other character is linework.
const tones = (rows) => [rows.map((r) => r.replace(/[^@]/g, ' ')), rows.map((r) => r.replaceAll('@', ' '))];

const projects = {
  tandurasa: {
    title: 'Tandurasa',
    text: 'Turn a photo of a flower into a 3D one, cross it with others, and arrange a bouquet.',
    rows: [['Role', 'Built solo'], ['Status', 'Live'], ['Stack', 'SvelteKit']],
    drawing: 'a daisy',
    layers: [FLOWER_PETALS, FLOWER_CENTRE],
  },
  stellar: {
    title: 'Stellar Express',
    text: "A night train through every birthday you've had. Each window shows the astronomy photo NASA published that day.",
    rows: [['Role', 'Built solo'], ['Status', 'Live'], ['Stack', 'Astro, Three.js']],
    drawing: 'a steam locomotive under a star',
    layers: tones(TRAIN),
  },
  tiksara: {
    title: 'Tiksara',
    text: "A dev overlay for Vue and Nuxt. It marks every element that overrides your design system's typography and shows the before and after, measured in the browser.",
    rows: [['Based on', 'Retouche by Damien Schneider'], ['Status', 'Published on npm'], ['Stack', 'TypeScript, Vue, Vite']],
    drawing: 'a framed letter A with an arrow marking its changed size',
    layers: tones(LETTER),
  },
};

function wrap(text, cols) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const last = lines.at(-1);
    if (!last) lines[0] = word;
    else if (last.length + 1 + word.length <= cols) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines.map((line) => [[0, line, 'value']]);
}

// The drawing, centred in the art column that starts at x.
function picture([mass, line], x, y, cw, step) {
  const left = x + ((ART_COLS - Math.max(...[...mass, ...line].map((r) => r.length))) / 2) * cw;
  return [...art(mass, left, y, cw, step, 'hair'), ...art(line, left, y, cw, step, 'value')];
}

function desktop({ title, text, rows, layers }) {
  const width = 907; // same as the hero, so the edges line up
  const cw = 8.4, step = 20, cols = 75, pad = 22, top = 34, span = 156;
  const textX = width - pad - cols * cw;
  const copy = wrap(text, cols);
  const facts = rows.flatMap(([key, value]) => leader(key, value, cols));
  // Title on the first baseline, facts ending on the last, the text halfway between.
  const gap = (span - step * (copy.length - 1) - step * (facts.length - 1)) / 2;
  assert(gap >= step, `${title} does not fit the desktop card`);
  return {
    width,
    height: top + span + 24,
    font: 14,
    body: [
      ...picture(layers, pad, top, cw, span / (ART_ROWS - 1)),
      ...column([{ title }], textX, top, cw, step, cols),
      ...column(copy, textX, top + gap, cw, step, cols),
      ...column(facts, textX, top + span - step * (facts.length - 1), cw, step, cols),
    ],
  };
}

function mobile({ title, text, rows, layers }) {
  const cw = 7.45, step = 18, cols = 43, pad = 15, top = 28, artCw = 7.8, artStep = 15;
  const width = Math.ceil(cols * cw + 2 * pad);
  const lines = [{ title }, [], ...wrap(text, cols), [], ...rows.flatMap(([key, value]) => leader(key, value, cols))];
  const textTop = top + (ART_ROWS - 1) * artStep + 36;
  return {
    width,
    height: textTop + (lines.length - 1) * step + 20,
    font: 13,
    body: [
      ...picture(layers, (width - ART_COLS * artCw) / 2, top, artCw, artStep),
      ...column(lines, pad, textTop, cw, step, cols),
    ],
  };
}

for (const [name, project] of Object.entries(projects)) {
  const { title, text, rows, drawing } = project;
  const desc = `ASCII drawing of ${drawing} beside a project card. ${title}. ${text} ${rows.map(([k, v]) => `${k}: ${v}`).join('. ')}.`;
  for (const [file, layout] of [[`project-${name}`, desktop(project)], [`project-${name}-mobile`, mobile(project)]]) {
    save(file, (colors) => card({ ...layout, title, desc }, colors));
  }
}

// Buttons under the cards. Icons are drawn on a 24px grid.
const buttons = {
  garden: ['Visit the garden', stroke('M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6M12 9C9 7 10 2 12 2s3 5 0 7M15 12c2-3 7-2 7 0s-5 3-7 0M12 15c3 2 2 7 0 7s-3-5 0-7M9 12c-2 3-7 2-7 0s5-3 7 0')],
  train: ['Board the train', stroke('M7 3h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M5 10h14M8.5 13.5h.01M15.5 13.5h.01M8 17l-2 4M16 17l2 4')],
  npm: ['Get it on npm', stroke('M12 3l9 5v8l-9 5l-9-5V8zM3 8l9 5l9-5M12 13v8')],
  code: ['Read the code', stroke('M8 7l-5 5l5 5M16 7l5 5l-5 5M14 4l-4 16')],
};
for (const [name, [label, icon]] of Object.entries(buttons)) {
  save(`link-${name}`, (colors) => button(label, icon, colors));
}
