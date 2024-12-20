describe('Activiteiten lijst', () => {
  it('should show the activiteiten list', () => {
    cy.intercept('http://localhost:9000/api/activiteiten', (req) => req.on('response', (res) => res.setDelay(2000))).as('slow_response');
    'http://localhost:9000/api/activiteiten/',
    cy.login('mock@data.be', '12345678');
    cy.visit('http://localhost:5173/activiteiten');
    cy.wait('@slow_response');
    cy.intercept(
      'GET',
      { fixture: 'activiteiten.json' },
    );
    cy.get('[data-cy=activiteiten]').should('have.length', 6);
  });
});