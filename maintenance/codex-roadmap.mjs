import { existsSync } from 'node:fs';

const roadmap = new URL('../ROADMAP.local.md', import.meta.url);
const guidance = [
  'Apply this only when the current request changes UI Fieldwork itself, including its skill, references, installer, or hooks.',
  'Preserve one portable skill, project and user choice of components, accessibility, and claims grounded in actual verification. Keep client hooks optional.',
  'Before editing, identify the concrete need or conflict and choose the smallest change that resolves it. If a proposal lacks evidence, verify the need first.',
  'After editing, run the applicable check and report evidence and any remaining gap.',
];

if (existsSync(roadmap)) {
  guidance.push('Read ROADMAP.local.md at the hook checkout root for the maintenance stages and evaluation criteria.');
}

console.log(JSON.stringify({
  hookSpecificOutput: {
    hookEventName: 'UserPromptSubmit',
    additionalContext: guidance.join('\n'),
  },
}));
