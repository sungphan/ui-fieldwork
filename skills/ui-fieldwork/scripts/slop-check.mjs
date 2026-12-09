#!/usr/bin/env node
// Flags common generated-UI defaults in markup and styles. Deterministic, no network.
// CLI:  node slop-check.mjs <file...>        exits 1 when anything is flagged
// Hook: node slop-check.mjs --hook           reads a PostToolUse event on stdin, never blocks
import { readFileSync, statSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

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
      const pattern = /(?:from-(?:purple|violet|indigo|fuchsia)-\d+[^"'`\n]{0,80}to-(?:blue|indigo|purple|violet|cyan|pink)-\d+)|(?:linear-gradient\([^)]*(?:#(?:6366f1|8b5cf6|7c3aed|a855f7|9333ea|4f46e5)|purple|violet|indigo)[^)]*\))/gi;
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
      const pattern = /(?:→|&rarr;|&#8594;)\s*(?:<\/(?:a|button|Link|NavLink)>|<\/span>\s*<\/(?:a|button|Link)>)/g;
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
      const all = [...families, ...googleFonts].filter(value => !/^(?:inherit|var\()/i.test(value));
      if (!all.length || !all.every(value => /^['"]?Inter\b/i.test(value))) return 0;
      return firstLine(text, /font-family:\s*['"]?Inter|family=Inter/i);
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

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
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
