describe('General', () => {
  it('doet niet veel', () => {
      expect(true).to.equal(true);
  });

    it('draait de applicatie', () => {
	cy.visit('http://localhost:5173');
	cy.get('h1').should('exist');
    });
  
    it('should login', () => {
        
        cy.login('mock@data.be', '12345678');
        // cy.wait('@slow_response');
        cy.get('h1').should('exist');
    });

})
