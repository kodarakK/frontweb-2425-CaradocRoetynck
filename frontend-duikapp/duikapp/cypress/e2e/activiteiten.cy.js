describe('Activiteiten lijst', () => {
  it('should show the activiteiten list', () => {
    cy.login('mock@data.be', '12345678');
    cy.visit('http://localhost:5173/activiteiten');
    cy.get('[data-cy=activiteiten]').should('have.length', 0);
  });
});