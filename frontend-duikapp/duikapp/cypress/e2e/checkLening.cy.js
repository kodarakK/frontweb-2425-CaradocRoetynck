describe('maak een item, leen een item uit en verwijder de lening en een item', () => {
  beforeEach(() => {
    cy.login('mock@data.be', '12345678');
  });

  it('zou een item moeten toevoegen', () => {
    cy.visit('http://localhost:5173/admin/inventaris/add');
    cy.get('[data-cy=itemType]').select(1);
    cy.get('[data-cy=itemLiter]').type('12');
    cy.get('[data-cy=itemDruk]').type('200');
    cy.get('[data-cy=itemIsNitrox]').check();
    cy.get('[data-cy=itemIsJeugd]').check();
    cy.get('[data-cy=itemSubmit]').click();
    cy.get('[data-cy=item]').should('have.length', 14);
  });

  it('zou een lening moeten aanmaken', () => {
    cy.visit('http://localhost:5173/admin/inventaris');
    cy.get('[data-cy=leen_uit_btn]').eq(0).click();
    cy.get('[data-cy=startDate]').type('2025-09-01T12:00');
    cy.get('[data-cy=endDate]').type('2025-09-04T22:00');
    cy.get('[data-cy=leen_uit]').click();
    cy.visit('http://localhost:5173/leningen');
    cy.get('[data-cy=lening]').should('have.length', 1);
    cy.get('[data-cy=verwijder_lening]').click();
    cy.visit('http://localhost:5173/leningen');
    cy.get('[data-cy=lening]').should('have.length', 0);
  });

  it('should remove an item', () => {
    cy.get('[data-cy=inventaris_btn]').click();
    cy.get('[data-cy=itemVerwijderKnop]').eq(2).click();
    cy.get('[data-cy=item]').should('have.length', 13);
  });

  it('should error with uitlening', () => {
    cy.visit('http://localhost:5173/admin/inventaris');
    cy.get('[data-cy=leen_uit_btn]').eq(0).click();
    cy.get('[data-cy=startDate]').type('2025-09-01T12:00');
    // end date niet invullen
    // cy.get("[data-cy=endDate]").type("2025-09-04T22:00");
    cy.get('[data-cy=leen_uit]').click();
    cy.get('[data-cy=end_date_error]').should('exist');
  });

  it('should error with uitlening', () => {
    cy.visit('http://localhost:5173/admin/inventaris');
    cy.get('[data-cy=leen_uit_btn]').eq(0).click();
    // start date niet invullen
    // cy.get("[data-cy=startDate]").type("2025-09-01T12:00");
    cy.get('[data-cy=endDate]').type('2025-09-04T22:00');
    cy.get('[data-cy=leen_uit]').click();
    cy.get('[data-cy=start_date_error]').should('exist');
  });

});
