// Template: point APP_URL at your app and adjust the selectors.
import { expect, test } from './fixtures';

test.skip(!process.env.APP_URL, 'Set APP_URL to run against your app');

test('sign up and verify the email address', async ({ page, inbox }) => {
  await page.goto('/signup');
  await page.getByLabel('Email').fill(inbox.address);
  await page.getByLabel('Password').fill('correct horse battery staple');
  await page.getByRole('button', { name: 'Create account' }).click();

  const email = await inbox.waitForEmail({ subject: 'verify', timeout: 90_000 });
  await page.getByLabel('Verification code').fill(email.code!);
  await page.getByRole('button', { name: 'Verify' }).click();
  await expect(page.getByText('Welcome')).toBeVisible();
});

test('log in with a magic link', async ({ page, inbox }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill(inbox.address);
  await page.getByRole('button', { name: 'Email me a link' }).click();

  const { link } = await inbox.waitForEmail({ subject: 'sign in', timeout: 90_000 });
  await page.goto(link!);
  await expect(page.getByText('Signed in')).toBeVisible();
});
