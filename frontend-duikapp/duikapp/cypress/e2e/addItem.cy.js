describe("voeg een item toe en verwijder _een_ item", () => {
  beforeEach(() => {
    cy.login('mock@data.be', '12345678');
  });

  it("should add an item", () => {
    cy.visit("http://localhost:5173/admin/inventaris/add");
    cy.get("[data-cy=itemType]").select(1);
    cy.get("[data-cy=itemLiter]").type("12");
    cy.get("[data-cy=itemDruk]").type("200");
    cy.get("[data-cy=itemIsNitrox]").check();
    cy.get("[data-cy=itemIsJeugd]").check();
    cy.get("[data-cy=itemIsOctopus]").check();
    cy.get("[data-cy=itemSubmit]").click();
    cy.get("[data-cy=item]").should("have.length", 5);
  });

  it("should remove an item", () => {
    cy.get("[data-cy=inventaris_btn]").click();
    cy.get("[data-cy=itemVerwijderKnop]").eq(0).click();
    cy.get("[data-cy=item]").should("have.length", 4);
  });
});