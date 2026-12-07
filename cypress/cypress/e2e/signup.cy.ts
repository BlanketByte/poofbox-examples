// Template: point APP_URL at your app and adjust the selectors.
describe('sign up', { testIsolation: true }, () => {
  before(function () {
    if (!Cypress.config('baseUrl')) this.skip();
  });

  it('verifies the email address', () => {
    cy.task('poofbox:createInbox').then(({ address, since }: { address: string; since: string }) => {
      cy.visit('/signup');
      cy.get('input[name=email]').type(address);
      cy.get('input[name=password]').type('correct horse battery staple');
      cy.contains('button', 'Create account').click();

      cy.task('poofbox:waitForEmail', { address, since, subject: 'verify' }, { timeout: 100_000 }).then(({ code }: { code: string }) => {
        cy.get('input[name=code]').type(code);
        cy.contains('button', 'Verify').click();
        cy.contains('Welcome').should('be.visible');
      });
      cy.task('poofbox:deleteInbox', address);
    });
  });
});
