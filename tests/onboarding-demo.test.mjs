import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

test('approval success focuses its status after a failed attempt', async () => {
  const html = await readFile(new URL('../docs/examples/onboarding-fieldwork.html', import.meta.url), 'utf8');
  const script = /<script>([\s\S]*?)<\/script>/.exec(html)?.[1];
  assert.ok(script);

  const elements = new Map();
  const document = {
    activeElement: null,
    getElementById(id) {
      if (id === 'approvalSuccess' && !elements.get('feedback')?.innerHTML.includes('id="approvalSuccess"')) return null;
      if (!elements.has(id)) {
        elements.set(id, {
          id,
          value: id === 'filter' ? 'all' : '',
          innerHTML: '',
          style: {},
          listeners: {},
          addEventListener(type, listener) { this.listeners[type] = listener; },
          focus() { document.activeElement = this; },
        });
      }
      return elements.get(id);
    },
  };
  runInNewContext(script, { document, window: { scrollTo() {} } });

  const row = { dataset: { index: '0' } };
  elements.get('rows').listeners.click({ target: { closest: () => row } });
  const approve = elements.get('approve');
  approve.listeners.click();
  assert.match(elements.get('feedback').innerHTML, /Approval could not be saved/);
  approve.listeners.click();
  assert.equal(document.activeElement.id, 'approvalSuccess');
});
