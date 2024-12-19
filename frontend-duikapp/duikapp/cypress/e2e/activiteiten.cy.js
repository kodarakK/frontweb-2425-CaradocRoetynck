describe('Activiteiten lijst', () => {
  it('should show the activiteiten list', () => {
    cy.visit('http://localhost:5173/activiteiten');
    cy.intercept(
      'GET',
      'http://localhost:9000/api/activiteiten/',
      { fixture: 'activiteiten.json' }
    );
    cy.get('[data-cy=activiteiten]').should('have.length', 0);
  });
});