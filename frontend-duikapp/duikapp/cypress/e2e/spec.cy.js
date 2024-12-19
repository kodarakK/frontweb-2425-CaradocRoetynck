describe('General', () => {
  it('doet niet veel', () => {
      expect(true).to.equal(true);
  });

    it('draait de applicatie', () => {
	cy.visit('http://localhost:5173');
	cy.get('h1').should('exist');
    });
})
