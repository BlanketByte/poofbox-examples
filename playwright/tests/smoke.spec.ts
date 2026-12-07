// Runs without an app: checks your token and that inboxes can be created.
import { expect, test } from './fixtures';

test('creates a disposable inbox', async ({ inbox }) => {
  expect(inbox.address).toMatch(/^[a-z]+-[a-z]+-\d{4}@/);
  expect(inbox.tagged('alice')).toContain('+alice@');
});
