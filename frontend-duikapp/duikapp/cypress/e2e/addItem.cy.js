describe('voeg een item toe en verwijder _een_ item', () => {
  beforeEach(() => {
    cy.login('mock@data.be', '12345678');
  });

  it('should add an item', () => {
    cy.visit('http://localhost:5173/admin/inventaris/add');
    cy.get('[data-cy=itemType]').select(1);
    cy.get('[data-cy=itemLiter]').type('12');
    cy.get('[data-cy=itemDruk]').type('200');
    cy.get('[data-cy=itemIsNitrox]').check();
    cy.get('[data-cy=itemIsJeugd]').check();
    // cy.get("[data-cy=itemIsOctopus]").check();
    cy.get('[data-cy=itemSubmit]').click();
    cy.get('[data-cy=item]').should('have.length', 9);
  });

  it('should remove an item', () => {
    cy.get('[data-cy=inventaris_btn]').click();
    cy.get('[data-cy=itemVerwijderKnop]').eq(0).click();
    cy.get('[data-cy=item]').should('have.length', 8);
  });

  it('should show the error message for an invalid liter', () => {
    cy.visit('http://localhost:5173/admin/inventaris/add');
    cy.get('[data-cy=itemType]').select(1);
    // cy.get('[data-cy=itemLiter]').type("12");
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=itemDruk]').type('200');
    cy.get('[data-cy=itemIsNitrox]').check();
    cy.get('[data-cy=itemIsJeugd]').check();
    // cy.get("[data-cy=itemIsOctopus]").check();
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=itemSubmit]').click();
    cy.get('body').click(0, 0);

    cy.get('[data-cy=axiosError]').should('exist');
    cy.get('[data-cy=axiosError]').contains('liter');
  });

  it('should show the error message for an invalid druk', () => {
    cy.visit('http://localhost:5173/admin/inventaris/add');
    cy.get('[data-cy=itemType]').select(1);
    cy.get('[data-cy=itemLiter]').type('12');
    cy.get('[data-cy=itemDruk]').type('-200');
    cy.get('[data-cy=itemIsNitrox]').check();
    cy.get('[data-cy=itemIsJeugd]').check();
    // cy.get("[data-cy=itemIsOctopus]").check();
    cy.get('[data-cy=itemSubmit]').click();
    cy.get('body').click(0, 0);

    cy.get('[data-cy=axiosError]').should('exist');
    cy.get('[data-cy=axiosError]').contains('druk');
  });

  it('should show the error message for an invalid maat', () => {
    cy.visit('http://localhost:5173/admin/inventaris/add');
    cy.get('[data-cy=itemType]').select(2);
    // cy.get("[data-cy=itemLiter]").type("12");
    // cy.get("[data-cy=itemDruk]").type("200");
    // cy.get("[data-cy=itemIsNitrox]").check();
    // cy.get("[data-cy=itemMaat]").select(1);
    cy.get('[data-cy=itemIsJeugd]').check();
    // cy.get("[data-cy=itemIsOctopus]").check();
    cy.get('[data-cy=itemSubmit]').click();
    cy.get('body').click(0, 0);

    cy.get('[data-cy=axiosError]').should('exist');
    cy.get('[data-cy=axiosError]').contains('maat');
  });
});