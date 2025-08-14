describe('item lijst', () => {
  it('should show the item list', () => {
    cy.login('mock@data.be', '12345678');
    cy.get("[data-cy=inventaris_btn]").click();
    cy.get('[data-cy=item]').should('have.length', 9);
  });
});