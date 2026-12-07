import { defineConfig } from 'cypress';
import { cypressTasks } from 'poofbox';

export default defineConfig({
  e2e: {
    baseUrl: process.env.APP_URL,
    supportFile: false,
    // createInbox, waitForEmail and deleteInbox run in Node: POOFBOX_TOKEN never reaches the browser.
    setupNodeEvents(on) {
      on('task', cypressTasks());
    },
  },
});
