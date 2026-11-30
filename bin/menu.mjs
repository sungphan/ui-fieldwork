import { clearScreenDown, cursorTo, emitKeypressEvents, moveCursor } from 'node:readline';

const { stdin, stdout } = process;
const color = stdout.isTTY && !process.env.NO_COLOR && process.env.TERM !== 'dumb';
const depth = stdout.getColorDepth?.() ?? 4;
const teal = depth >= 24 ? '38;2;115;192;176' : '36';

const banner = [
  '  #       #   # #####   ##### ##### ##### #     ####  #   #  ###  ####  #   #',
  '  ##      #   #   #     #       #   #     #     #   # #   # #   # #   # #  #',
  '#####     #   #   #     ####    #   ####  #     #   # # # # #   # ####  ###',
  ' ##       #   #   #     #       #   #     #     #   # # # # #   # #  #  #  #',
  '  #        ###  #####   #     ##### ##### ##### ####   # #   ###  #   # #   #',
];
const palette = [
  ['125;205;187', 115, '36'],
  ['132;193;208', 116, '96'],
  ['143;179;222', 110, '94'],
  ['161;171;225', 146, '94'],
  ['180;166;222', 146, '95'],
  ['199;177;222', 182, '95'],
];
const bannerWidth = Math.max(...banner.map((line) => line.length)) + 1;

export const tone = (code, text) => color ? `\x1b[${code}m${text}\x1b[0m` : text;

function drawBanner() {
  return Array.from({ length: banner.length + 1 }, (_, row) => {
    let line = '';
    for (let column = 0; column < bannerWidth; column += 1) {
      if (banner[row]?.[column] === '#') {
        const [rgb, indexed, basic] = palette[Math.floor(column * palette.length / bannerWidth)];
        const ink = depth >= 24 ? `38;2;${rgb}` : depth >= 8 ? `38;5;${indexed}` : basic;
        line += color ? tone(ink, '█') : '#';
      } else if (column > 0 && banner[row - 1]?.[column - 1] === '#') {
        line += color ? tone(depth >= 24 ? '38;2;50;60;77' : '90', '▒') : '.';
      } else {
        line += ' ';
      }
    }
    return line.trimEnd();
  });
}

export function select(title, choices, { hero = false } = {}) {
  return new Promise((resolve) => {
    let index = 0;
    let lines = 0;
    const large = hero && (stdout.columns || 80) > bannerWidth && (stdout.rows || 24) >= 12;
    const art = large ? drawBanner() : [];

    function render() {
      if (lines) moveCursor(stdout, 0, -lines);
      cursorTo(stdout, 0);
      clearScreenDown(stdout);
      const width = Math.max(1, (stdout.columns || 80) - 1);
      const height = stdout.rows || 24;
      const heading = large ? [] : [tone('1', 'UI FIELDWORK'.slice(0, width))];
      const visible = Math.min(choices.length, Math.max(1, height - art.length - heading.length - 4));
      const start = Math.min(Math.max(index - visible + 1, 0), choices.length - visible);
      const fullHint = `${index + 1}/${choices.length} · ↑↓ Move · Enter Select · Esc Cancel`;
      const hint = [fullHint, '↑↓ Move · Enter · Esc Cancel', 'Esc · ↑↓ · ↵'].find((line) => line.length <= width) ?? 'Esc';
      const rows = [
        ...heading,
        tone('1', title.slice(0, width)),
        ...choices.slice(start, start + visible).map(([, label], offset) => {
          const active = start + offset === index;
          const line = `${active ? '›' : ' '} ${label}`.slice(0, width);
          return active ? tone(`1;${teal}`, line) : line;
        }),
        hint.slice(0, width),
      ];
      stdout.write(`${rows.join('\n')}\n`);
      lines = rows.length;
    }

    function finish(value) {
      stdin.off('keypress', onKey);
      stdin.setRawMode(wasRaw);
      stdin.pause();
      resolve(value);
    }

    function onKey(_text, key) {
      if (!key) return;
      if (key.name === 'escape' || (key.ctrl && key.name === 'c')) {
        if (key.ctrl) process.exitCode = 130;
        finish(undefined);
      } else if (key.name === 'return' || key.name === 'enter') {
        finish(choices[index][0]);
      } else if (['up', 'down', 'home', 'end'].includes(key.name)) {
        if (key.name === 'home') index = 0;
        if (key.name === 'end') index = choices.length - 1;
        if (key.name === 'up') index = (index + choices.length - 1) % choices.length;
        if (key.name === 'down') index = (index + 1) % choices.length;
        render();
      }
    }

    const wasRaw = stdin.isRaw;
    emitKeypressEvents(stdin);
    stdin.setRawMode(true);
    stdin.on('keypress', onKey);
    stdin.resume();

    if (large) stdout.write(`${art.join('\n')}\n\n`);
    render();
  });
}
