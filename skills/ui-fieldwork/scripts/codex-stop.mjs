import { readFileSync } from 'node:fs';

let event;
try {
  event = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0);
}

if (
  event?.hook_event_name === 'Stop' &&
  event.stop_hook_active === false &&
  typeof event.last_assistant_message === 'string' &&
  /(?:^|\n)UI verification: pending[ \t]*—[ \t]*\S[^\r\n]*$/i.test(
    event.last_assistant_message.trimEnd(),
  )
) {
  console.log(JSON.stringify({
    decision: 'block',
    reason: 'Run the pending UI verification already identified in this turn if it is available and in scope. Report the result or the concrete blocker. If the user ended or narrowed the task, respect that instruction.',
  }));
}
