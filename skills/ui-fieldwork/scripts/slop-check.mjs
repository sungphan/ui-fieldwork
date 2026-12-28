#!/usr/bin/env node
// Flags common generated-UI defaults in markup and styles. Deterministic, no network.
// CLI:  node slop-check.mjs <file...>        exits 1 when anything is flagged
// Hook: node slop-check.mjs --hook           reads a PostToolUse event on stdin, never blocks
import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const EXTENSIONS = new Set([
  '.html', '.htm', '.css', '.scss', '.sass', '.less',
  '.js', '.jsx', '.ts', '.tsx', '.vue', '.svelte', '.astro', '.mdx',
]);

const count = (text, pattern) => (text.match(pattern) || []).length;
const lineOf = (text, index) => text.slice(0, index).split('\n').length;
const firstLine = (text, pattern) => {
  const match = new RegExp(pattern.source, pattern.flags.replace('g', '')).exec(text);
  return match ? lineOf(text, match.index) : 1;
};

// Each rule returns a line number when it fires, or 0.
export const RULES = [
  {
    id: 'purple-blue-gradient',
    message: 'Purple/indigo-to-blue gradient is a default look; choose colors from the brief.',
    test: text => {
      // The oklch branch covers hues 270-309 and skips low chroma, so tinted greys stay quiet.
      // Lengths are bounded so malformed input cannot outlast the hook timeout.
      const pattern = /(?:from-(?:purple|violet|indigo|fuchsia)-\d+[^"'`\n]{0,80}to-(?:blue|indigo|purple|violet|cyan|pink)-\d+)|(?:linear-gradient\([^)]{0,300}(?:#(?:6366f1|8b5cf6|7c3aed|a855f7|9333ea|4f46e5)|purple|violet|indigo)[^)]{0,300}\))|linear-gradient\((?:[^()]|\([^()]{0,80}\)){0,300}?oklch\(\s*[\d.]+%?\s+(?:0?\.[1-9]\d*|[3-9]\d%|100%)\s+(?:2[789]\d|30\d)(?:\.\d+)?(?:deg)?\s*[/)]/gi;
      return count(text, pattern) ? firstLine(text, pattern) : 0;
    },
  },
  {
    id: 'gradient-text',
    message: 'Gradient-filled headline text is a common generated tell.',
    test: text => {
      const pattern = /bg-clip-text[^"'`\n]{0,80}text-transparent|text-transparent[^"'`\n]{0,80}bg-clip-text|-webkit-background-clip:\s*text|background-clip:\s*text/gi;
      return count(text, pattern) ? firstLine(text, pattern) : 0;
    },
  },
  {
    id: 'cream-terracotta',
    message: 'Cream background with a terracotta accent is a default generated palette.',
    test: text => {
      const cream = /#f4f1ea\b|#f5f1ea\b|#f6f2ea\b|#faf7f2\b/i;
      const clay = /#d97757\b|#da7756\b|#cc785c\b/i;
      return cream.test(text) && clay.test(text) ? firstLine(text, clay) : 0;
    },
  },
  {
    id: 'eyebrow-caps',
    message: 'Tracked all-caps eyebrow labels repeated above headings; keep labels only where they carry information.',
    test: text => {
      const tailwind = /\buppercase\b[^"'`\n]{0,60}\btracking-(?:wider|widest|\[0?\.[1-9]\d*em\])|\btracking-(?:wider|widest|\[0?\.[1-9]\d*em\])[^"'`\n]{0,60}\buppercase\b/g;
      const css = /text-transform:\s*uppercase;[^}]{0,120}letter-spacing:\s*(?:0?\.(?:[1-9])\d*em|[2-9]px)|letter-spacing:\s*(?:0?\.(?:[1-9])\d*em|[2-9]px);[^}]{0,120}text-transform:\s*uppercase/g;
      const hits = count(text, tailwind) + count(text, css);
      return hits >= 3 ? firstLine(text, count(text, tailwind) ? tailwind : css) : 0;
    },
  },
  {
    id: 'arrow-links',
    message: 'An arrow appended to link or button text; use it only where it signals direction.',
    test: text => {
      // Icon arrows count only after text, so icon-only next buttons stay quiet.
      const pattern = /(?:→|&rarr;|&#8594;|(?<=[^\s>]\s*)<\w*ArrowRight(?:Icon)?\b[^>]*\/>)\s*(?:<\/(?:a|button|Button|Link|NavLink)>|<\/span>\s*<\/(?:a|button|Link)>)/g;
      return count(text, pattern) >= 2 ? firstLine(text, pattern) : 0;
    },
  },
  {
    id: 'numbered-markers',
    message: '01 / 02 / 03 markers; keep them only if the content is a real sequence.',
    test: text => {
      const pattern = />\s*0[1-9](?:\.|\s*(?:·|&middot;|—|–|\/)[^<]{0,40})?\s*</g;
      return count(text, pattern) >= 3 ? firstLine(text, pattern) : 0;
    },
  },
  {
    id: 'middot-meta',
    message: 'Repeated middle dots can resemble generated meta; preserve them when they separate meaningful product data.',
    test: text => {
      const pattern = /\S\s(?:·|&middot;|&#183;)\s\S/g;
      return count(text, pattern) >= 4 ? firstLine(text, pattern) : 0;
    },
  },
  {
    id: 'soft-shadow-cards',
    message: 'The same soft grey shadow repeated on many surfaces; vary elevation by hierarchy.',
    test: text => {
      const pattern = /box-shadow:[^;]*rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0?\.(?:08|1|10)\s*\)|\brounded-(?:xl|2xl)\b[^"'`\n]{0,80}\bshadow-md\b|\bshadow-md\b[^"'`\n]{0,80}\brounded-(?:xl|2xl)\b/g;
      return count(text, pattern) >= 6 ? firstLine(text, pattern) : 0;
    },
  },
  {
    id: 'reveal-everything',
    message: 'Entrance animation on many sections; prefer one orchestrated moment and respect reduced motion.',
    test: text => {
      const pattern = /data-aos=["']fade|animate-fade-(?:in-)?up|\bfade-in-up\b|\bfadeInUp\b|whileInView=/g;
      return count(text, pattern) >= 3 ? firstLine(text, pattern) : 0;
    },
  },
  {
    id: 'inter-only',
    message: 'Inter is the only typeface; choose type for this product or confirm it is the brand face.',
    test: text => {
      const families = [...text.matchAll(/font-family:\s*([^;}{]+)/gi)].map(match => match[1].trim());
      const googleFonts = [...text.matchAll(/fonts\.googleapis\.com\/css2?\?family=([^"'&\s]+)/gi)].map(match => match[1]);
      // Skips variables that hold sizes or settings, and code fonts, which do not make a page less Inter-only.
      const variables = [...text.matchAll(/(?<![\w-])--(?![\w-]{0,60}(?:size|weight|style|stretch|feature|variation|variant|leading|tracking|line-?height|spacing|smoothing|mono|code))[\w-]{0,60}?font[\w-]{0,60}:(?!\s*(?:[\d.]|(?:calc|clamp|min|max)\())\s*([^;}{]+)/gi)].map(match => match[1].trim());
      const nextFonts = [...text.matchAll(/import\s+(?:\{([^}]+)\}|\w+)\s+from\s*['"]next\/font\/(?:google|local)['"]/g)]
        .flatMap(match => (match[1] ?? 'local').split(',').map(name => name.trim()).filter(Boolean));
      const inline = [...text.matchAll(/fontFamily:\s*(['"`])(.*?)\1/g)].map(match => match[2].trim());
      const themes = [...text.matchAll(/fontFamily:\s*\{([^}]*)\}/g)]
        .flatMap(match => [...match[1].matchAll(/[\w'"-]+\s*:\s*\[?\s*(['"`])(.*?)\1/g)].map(entry => entry[2].trim()));
      const all = [...families, ...googleFonts, ...variables, ...nextFonts, ...inline, ...themes].filter(value => !/^(?:inherit|var\()/i.test(value));
      if (!all.length || !all.every(value => /^['"]?Inter\b/i.test(value))) return 0;
      return firstLine(text, /font-family:\s*['"]?Inter\b|family=Inter\b|(?<![\w-])--[\w-]{0,60}?font[\w-]{0,60}:\s*['"]?Inter\b|import\s+\{\s*Inter\b|fontFamily:\s*(?:['"`]{1,2}Inter\b|\{[^}]*?['"`]Inter\b)/i);
    },
  },
  {
    id: 'system-sans-only',
    message: 'System sans is the only typeface; choose type for this product or confirm it is the brand face.',
    test: text => {
      const families = [...text.matchAll(/font-family:\s*([^;}{]+)/gi)].map(match => match[1].trim());
      const systemSans = /^(?:['"]?(?:system-ui|ui-sans-serif|-apple-system|blinkmacsystemfont|segoe ui|arial|helvetica|sans-serif)\b)/i;
      if (!families.length || !families.every(value => systemSans.test(value))) return 0;
      return firstLine(text, /font-family:\s*['"]?(?:system-ui|ui-sans-serif|-apple-system|blinkmacsystemfont|segoe ui|arial|helvetica|sans-serif)\b/i);
    },
  },
  {
    id: 'placeholder-copy',
    message: 'Placeholder copy left in the UI; use real or realistic content.',
    test: text => {
      const pattern = /lorem ipsum|dolor sit amet/gi;
      return count(text, pattern) ? firstLine(text, pattern) : 0;
    },
  },
];

export function check(text) {
  const findings = [];
  for (const rule of RULES) {
    const line = rule.test(text);
    if (line) findings.push({ rule: rule.id, line, message: rule.message });
  }
  return findings;
}

export function checkFile(path) {
  if (!EXTENSIONS.has(extname(path).toLowerCase())) return [];
  if (!statSync(path).isFile()) throw new Error(`${path} is not a file.`);
  const text = readFileSync(path, 'utf8');
  return check(text).map(finding => ({ file: path, ...finding }));
}

const format = (findings, includeFile = true) => findings.map(f => `${includeFile ? `${f.file}:` : ''}${f.line} ${f.rule} — ${f.message}`).join('\n');

function hook() {
  let event;
  try {
    event = JSON.parse(readFileSync(0, 'utf8'));
  } catch {
    return;
  }
  const path = event?.tool_input?.file_path ?? event?.tool_input?.path;
  if (event?.hook_event_name !== 'PostToolUse' || typeof path !== 'string') return;
  let findings;
  try {
    findings = checkFile(path);
  } catch {
    return;
  }
  if (!findings.length) return;
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PostToolUse',
      additionalContext: `ui-fieldwork slop-check found patterns associated with generated-UI defaults. Review the surrounding UI: change decorative defaults when appropriate, and preserve patterns that carry product meaning or are chosen by the brief or design system:\n${format(findings, false)}`,
    },
  }));
}

// Node resolves symlinks in import.meta.url but not in argv, and linked installs are supported.
const isMain = existsSync(process.argv[1] ?? '') && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  const args = process.argv.slice(2);
  if (args.includes('--hook')) {
    hook();
  } else if (!args.length || args.includes('--help')) {
    console.log('Usage: node slop-check.mjs <file...>\n       node slop-check.mjs --hook   (PostToolUse hook, reads stdin)');
    process.exit(args.length ? 0 : 1);
  } else {
    try {
      const findings = args.flatMap(checkFile);
      if (findings.length) {
        console.log(format(findings));
        process.exit(1);
      }
      console.log('slop-check: no common generated-UI defaults found.');
    } catch (error) {
      console.error(`slop-check: ${error.message}`);
      process.exitCode = 1;
    }
  }
}
