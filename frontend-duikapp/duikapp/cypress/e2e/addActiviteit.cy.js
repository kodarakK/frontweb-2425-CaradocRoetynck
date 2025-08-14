describe("voeg een activiteit toe en verwijder een activiteit", () => {
  beforeEach(() => {});
  it("should add a activiteit", () => {
    // go to add page
    // cy.login("mock@data.be", "12345678");
    // cy.get("[data-cy=nav-activiteiten");

    cy.visit("http://localhost:5173/activiteiten/add");
    cy.get("[data-cy=loginEmail]").clear();
    cy.get("[data-cy=loginEmail]").type(email);

    cy.get("[data-cy=loginPassword]").clear();
    cy.get("[data-cy=loginPassword]").type(password);

    cy.intercept("http://localhost:9000/api/sessions", (req) => {
      req.on("response", (res) => {
        res.setDelay(4000);
      });
    }).as("slow_response");
    cy.get("[data-cy=loginSubmit]").click();
    // populate values
    cy.get("[data-cy=activiteitType]").select(2);
    cy.get("[data-cy=activiteitNaam]").type("duik");
    cy.get("[data-cy=activiteitBeschrijving]").type("duik");
    cy.get("[data-cy=activiteitDatum]").type("2025-06-01T08:30");
    cy.get("[data-cy=activiteitPlaats]").type("gavers");
    cy.get("[data-cy=activiteitAantalPlaatsen]").type("10");
    cy.get("[data-cy=activiteitIsJeugd]").check();
    cy.get("[data-cy=activiteitSubmit]").click();

    // check if activiteit has been added
    cy.visit("http://localhost:5173/activiteiten");
    cy.get("[data-cy=activiteiten]").should("have.length", 7);
  });

  it("should remove the transaction", () => {
    cy.visit("http://localhost:5173/activiteiten");
    cy.get("[data-cy=activiteitVerwijderKnop]").eq(6).click();
    cy.get("[data-cy=activiteiten]").should("have.length", 6);
  });

  it("should show the error message for an invalid type", () => {
    cy.visit("http://localhost:5173/activiteiten/add");

    // cy.get('[data-cy=activiteitType]').select(2);
    // cy.get('body').click(0, 0);
    cy.get("[data-cy=activiteitNaam]").type("duik");
    cy.get("[data-cy=activiteitBeschrijving]").type("duik");
    cy.get("[data-cy=activiteitDatum]").type("2025-06-01T08:30");
    cy.get("[data-cy=activiteitPlaats]").type("gavers");
    cy.get("[data-cy=activiteitAantalPlaatsen]").type("10");
    cy.get("[data-cy=activiteitIsJeugd]").check();
    // cy.get('body').click(0, 0);
    cy.get("[data-cy=activiteitSubmit]").click();
    cy.get("body").click(0, 0);

    cy.get("[data-cy=activiteit_add_select_type_error]").should("exist");
  });

  it("should show the error message for an invalid naam", () => {
    cy.visit("http://localhost:5173/activiteiten/add");

    cy.get("[data-cy=activiteitType]").select(2);
    // cy.get('[data-cy=activiteitNaam]').type("duik");
    // cy.get('body').click(0, 0);
    cy.get("[data-cy=activiteitBeschrijving]").type("duik");
    cy.get("[data-cy=activiteitDatum]").type("2025-06-01T08:30");
    cy.get("[data-cy=activiteitPlaats]").type("gavers");
    cy.get("[data-cy=activiteitAantalPlaatsen]").type("10");
    cy.get("[data-cy=activiteitIsJeugd]").check();
    // cy.get('body').click(0, 0);
    cy.get("[data-cy=activiteitSubmit]").click();
    cy.get("body").click(0, 0);

    cy.get("[data-cy=activiteit_add_string_input_naam_error]").should("exist");
  });
  it("should show the error message for an invalid beschrijving", () => {
    cy.visit("http://localhost:5173/activiteiten/add");

    cy.get("[data-cy=activiteitType]").select(2);
    cy.get("[data-cy=activiteitNaam]").type("duik");
    // cy.get('[data-cy=activiteitBeschrijving]').type("duik");
    // cy.get('body').click(0, 0);
    cy.get("[data-cy=activiteitDatum]").type("2025-06-01T08:30");
    cy.get("[data-cy=activiteitPlaats]").type("gavers");
    cy.get("[data-cy=activiteitAantalPlaatsen]").type("10");
    cy.get("[data-cy=activiteitIsJeugd]").check();
    // cy.get('body').click(0, 0);
    cy.get("[data-cy=activiteitSubmit]").click();
    cy.get("body").click(0, 0);

    cy.get("[data-cy=activiteit_add_string_beschrijving_error]").should(
      "exist",
    );
  });
  it("should show the error message for an invalid datum", () => {
    cy.visit("http://localhost:5173/activiteiten/add");

    cy.get("[data-cy=activiteitType]").select(2);
    cy.get("[data-cy=activiteitNaam]").type("duik");
    cy.get("[data-cy=activiteitBeschrijving]").type("duik");
    // cy.get('[data-cy=activiteitDatum]').type('2025-06-01T08:30');
    cy.get("body").click(0, 0);
    cy.get("[data-cy=activiteitPlaats]").type("gavers");
    cy.get("[data-cy=activiteitAantalPlaatsen]").type("10");
    cy.get("[data-cy=activiteitIsJeugd]").check();
    cy.get("body").click(0, 0);
    cy.get("[data-cy=activiteitSubmit]").click();
    cy.get("body").click(0, 0);

    cy.get("[data-cy=activiteit_add_datum_input_datum_error]").should("exist");
  });
  it("should show the error message for an invalid plaats", () => {
    cy.visit("http://localhost:5173/activiteiten/add");

    cy.get("[data-cy=activiteitType]").select(2);
    cy.get("[data-cy=activiteitNaam]").type("duik");
    cy.get("[data-cy=activiteitBeschrijving]").type("duik");
    cy.get("[data-cy=activiteitDatum]").type("2025-06-01T08:30");
    // cy.get('[data-cy=activiteitPlaats]').type('gavers');
    // cy.get('body').click(0, 0);
    cy.get("[data-cy=activiteitAantalPlaatsen]").type("10");
    cy.get("[data-cy=activiteitIsJeugd]").check();
    // cy.get('body').click(0, 0);
    cy.get("[data-cy=activiteitSubmit]").click();
    cy.get("body").click(0, 0);

    cy.get("[data-cy=activiteit_add_string_input_plaats_error]").should(
      "exist",
    );
  });
  it("should show the error message for an invalid aantalPlaatsen", () => {
    cy.visit("http://localhost:5173/activiteiten/add");

    cy.get("[data-cy=activiteitType]").select(2);
    cy.get("[data-cy=activiteitNaam]").type("duik");
    cy.get("[data-cy=activiteitBeschrijving]").type("duik");
    cy.get("[data-cy=activiteitDatum]").type("2025-06-01T08:30");
    cy.get("[data-cy=activiteitPlaats]").type("gavers");
    // cy.get('[data-cy=activiteitAantalPlaatsen]').type('10');
    // cy.get('body').click(0, 0);
    cy.get("[data-cy=activiteitIsJeugd]").check();
    // cy.get('body').click(0, 0);
    cy.get("[data-cy=activiteitSubmit]").click();
    cy.get("body").click(0, 0);

    cy.get("[data-cy=activiteit_add_number_input_aantalPlaatsen_error]").should(
      "exist",
    );
  });
});
