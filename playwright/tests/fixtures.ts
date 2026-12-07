import { test as base } from '@playwright/test';
import { Poofbox, type Inbox } from 'poofbox';

const pb = new Poofbox(); // reads POOFBOX_TOKEN

/** A fresh disposable inbox for every test, deleted afterwards. */
export const test = base.extend<{ inbox: Inbox }>({
  inbox: async ({}, use) => {
    const inbox = await pb.createInbox();
    await use(inbox);
    await inbox.delete();
  },
});

export { expect } from '@playwright/test';
