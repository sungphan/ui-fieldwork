import { readFileSync } from 'node:fs';

let event;
try {
  event = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0);
}

function hasPendingCheck(message) {
  // Agents often add notes after the evidence line, so the last status outside code fences decides.
  let status = '';
  let fence;
  for (const line of message.split(/\r?\n/)) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (!marker) {
      const text = line.replaceAll('**', '');
      if (!fence && /^UI verification:/i.test(text)) status = text;
      continue;
    }
    const [, delimiter, suffix] = marker;
    if (fence) {
      if (delimiter[0] === fence[0] && delimiter.length >= fence.length && !suffix.trim()) fence = undefined;
    } else if (delimiter[0] === '~' || !suffix.includes('`')) {
      fence = delimiter;
    }
  }
  return /^UI verification: pending[ \t]*—[ \t]*\S/i.test(status);
}

if (
  event?.hook_event_name === 'Stop' &&
  event.stop_hook_active === false &&
  typeof event.last_assistant_message === 'string' &&
  hasPendingCheck(event.last_assistant_message)
) {
  console.log(JSON.stringify({
    decision: 'block',
    reason: 'Run the pending UI verification already identified in this turn if it is available and in scope. Report the result or the concrete blocker. If the user ended or narrowed the task, respect that instruction.',
  }));
}
