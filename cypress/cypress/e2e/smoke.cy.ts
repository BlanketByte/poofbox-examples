// Runs without an app: checks your token and that inboxes can be created.
it('creates and deletes a disposable inbox', () => {
  cy.task('poofbox:createInbox').then(({ address }: { address: string }) => {
    expect(address).to.match(/^[a-z]+-[a-z]+-\d{4}@/);
    cy.task('poofbox:deleteInbox', address);
  });
});
