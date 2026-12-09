import { readFileSync } from 'node:fs';

let event;
try {
  event = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0);
}

function hasPendingCheck(message) {
  const lines = message.trimEnd().split(/\r?\n/);
  const last = lines.pop();
  if (!/^UI verification: pending[ \t]*—[ \t]*\S.*$/i.test(last)) return false;

  let fence;
  for (const line of lines) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (!marker) continue;
    const [, delimiter, suffix] = marker;
    if (fence) {
      if (delimiter[0] === fence[0] && delimiter.length >= fence.length && !suffix.trim()) fence = undefined;
    } else if (delimiter[0] === '~' || !suffix.includes('`')) {
      fence = delimiter;
    }
  }
  return !fence;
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
