describe('Basic UI', () => {
  it('shows the commands link', () => {
    cy.visit('/');
    cy.contains('type').should('be.visible');
  });
});

