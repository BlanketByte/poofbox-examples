# Poofbox examples

Ready-to-copy end-to-end tests for sign-up emails, verification codes, magic links and password resets, using [Poofbox](https://poofboxmail.com) disposable inboxes. Every test gets its own real inbox, waits for the email, and reads the code or link from it. No shared Gmail account, no IMAP, no sleep loops.

| Folder | Stack | Client |
| --- | --- | --- |
| [`playwright/`](playwright) | Playwright Test (TypeScript) | [`poofbox` on npm](https://www.npmjs.com/package/poofbox) |
| [`cypress/`](cypress) | Cypress | [`poofbox` on npm](https://www.npmjs.com/package/poofbox) (`cypressTasks()`) |
| [`pytest/`](pytest) | pytest + Playwright for Python | [`poofbox` on PyPI](https://pypi.org/project/poofbox/) (fixtures) |

## Run them

1. Get Poofbox at [poofboxmail.com](https://poofboxmail.com) (from €3.99/month), then in the dashboard open **MCP access → New token**.
2. `export POOFBOX_TOKEN=pbm_…`
3. Run the smoke test, which needs no app:

```bash
cd playwright && npm install && npx playwright test tests/smoke.spec.ts
cd cypress && npm install && npx cypress run --spec cypress/e2e/smoke.cy.ts
cd pytest && pip install -r requirements.txt && pytest tests/test_smoke.py
```

4. To test your own sign-up flow, set `APP_URL=https://staging.your-app.com`, adjust the selectors in the `signup` tests, and run all tests.

## In CI

Add `POOFBOX_TOKEN` as a repository secret. The [workflow](.github/workflows/examples.yml) runs the smoke tests on every push; without the secret it skips them.

## Tips

- **One inbox per test** keeps parallel workers apart. Need many addresses? `inbox.tagged('alice')` gives `name+alice@…`, delivered to the same inbox.
- **Filter, don't sleep**: pass `subject` or `from` so a welcome email is never mistaken for the verification one.
- **Accounts you keep** (a test user that gets password resets later) belong on the permanent domain: `createInbox({ domain: 'poofy.uk' })`.
- **Webhooks**: on Personal and Pro, Poofbox can POST each new email to your server, signed; verify with `verifyWebhook()` / `verify_webhook()`.

Guides: [Playwright](https://poofboxmail.com/playwright-email-testing) · [Cypress](https://poofboxmail.com/cypress-email-testing) · [pytest](https://poofboxmail.com/pytest-email-testing) · [Docs](https://poofboxmail.com/docs)

MIT licensed. Made by [BLANKET BYTE](https://blanketbyte.com).
