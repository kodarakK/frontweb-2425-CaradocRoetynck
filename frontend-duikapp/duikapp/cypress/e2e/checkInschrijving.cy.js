describe('voeg een activiteit toe, schrijf in, schrijf uit en verwijder een activiteit', () => {
  beforeEach(() => {
    cy.login('mock@data.be', '12345678');
  });

  it('should show the error message for an invalid type', () => {
    cy.visit('http://localhost:5173/activiteiten/add');

    // cy.get('[data-cy=activiteitType]').select(2);
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitNaam]').type('duik');
    cy.get('[data-cy=activiteitBeschrijving]').type('duik');
    cy.get('[data-cy=activiteitDatum]').type('2025-06-01T08:30');
    cy.get('[data-cy=activiteitPlaats]').type('gavers');
    cy.get('[data-cy=activiteitAantalPlaatsen]').type('10');
    cy.get('[data-cy=activiteitIsJeugd]').check();
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitSubmit]').click();
    cy.get('body').click(0, 0);

    cy.get('[data-cy=activiteit_add_select_type_error]').should('exist');
  });

  it('should show the error message for an invalid naam', () => {
    cy.visit('http://localhost:5173/activiteiten/add');

    cy.get('[data-cy=activiteitType]').select(2);
    // cy.get('[data-cy=activiteitNaam]').type("duik");
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitBeschrijving]').type('duik');
    cy.get('[data-cy=activiteitDatum]').type('2025-06-01T08:30');
    cy.get('[data-cy=activiteitPlaats]').type('gavers');
    cy.get('[data-cy=activiteitAantalPlaatsen]').type('10');
    cy.get('[data-cy=activiteitIsJeugd]').check();
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitSubmit]').click();
    cy.get('body').click(0, 0);

    cy.get('[data-cy=activiteit_add_string_input_naam_error]').should('exist');
  });

  it('should show the error message for an invalid beschrijving', () => {
    cy.visit('http://localhost:5173/activiteiten/add');

    cy.get('[data-cy=activiteitType]').select(2);
    cy.get('[data-cy=activiteitNaam]').type('duik');
    // cy.get('[data-cy=activiteitBeschrijving]').type("duik");
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitDatum]').type('2025-06-01T08:30');
    cy.get('[data-cy=activiteitPlaats]').type('gavers');
    cy.get('[data-cy=activiteitAantalPlaatsen]').type('10');
    cy.get('[data-cy=activiteitIsJeugd]').check();
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitSubmit]').click();
    cy.get('body').click(0, 0);

    cy.get('[data-cy=activiteit_add_string_beschrijving_error]').should(
      'exist',
    );
  });
  it('should show the error message for an invalid datum', () => {
    cy.visit('http://localhost:5173/activiteiten/add');

    cy.get('[data-cy=activiteitType]').select(2);
    cy.get('[data-cy=activiteitNaam]').type('duik');
    cy.get('[data-cy=activiteitBeschrijving]').type('duik');
    // cy.get('[data-cy=activiteitDatum]').type('2025-06-01T08:30');
    cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitPlaats]').type('gavers');
    cy.get('[data-cy=activiteitAantalPlaatsen]').type('10');
    cy.get('[data-cy=activiteitIsJeugd]').check();
    cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitSubmit]').click();
    cy.get('body').click(0, 0);

    cy.get('[data-cy=activiteit_add_datum_input_datum_error]').should('exist');
  });
  it('should show the error message for an invalid plaats', () => {
    cy.visit('http://localhost:5173/activiteiten/add');

    cy.get('[data-cy=activiteitType]').select(2);
    cy.get('[data-cy=activiteitNaam]').type('duik');
    cy.get('[data-cy=activiteitBeschrijving]').type('duik');
    cy.get('[data-cy=activiteitDatum]').type('2025-06-01T08:30');
    // cy.get('[data-cy=activiteitPlaats]').type('gavers');
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitAantalPlaatsen]').type('10');
    cy.get('[data-cy=activiteitIsJeugd]').check();
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitSubmit]').click();
    cy.get('body').click(0, 0);

    cy.get('[data-cy=activiteit_add_string_input_plaats_error]').should(
      'exist',
    );
  });
  it('should show the error message for an invalid aantalPlaatsen', () => {
    cy.visit('http://localhost:5173/activiteiten/add');

    cy.get('[data-cy=activiteitType]').select(2);
    cy.get('[data-cy=activiteitNaam]').type('duik');
    cy.get('[data-cy=activiteitBeschrijving]').type('duik');
    cy.get('[data-cy=activiteitDatum]').type('2025-06-01T08:30');
    cy.get('[data-cy=activiteitPlaats]').type('gavers');
    // cy.get('[data-cy=activiteitAantalPlaatsen]').type('10');
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitIsJeugd]').check();
    // cy.get('body').click(0, 0);
    cy.get('[data-cy=activiteitSubmit]').click();
    cy.get('body').click(0, 0);

    cy.get('[data-cy=activiteit_add_number_input_aantalPlaatsen_error]').should(
      'exist',
    );
  });
  it('should add a activiteit', () => {
    cy.visit('http://localhost:5173/activiteiten/add');

    // populate values
    cy.get('[data-cy=activiteitType]').select(2);
    cy.get('[data-cy=activiteitNaam]').type('duik');
    cy.get('[data-cy=activiteitBeschrijving]').type('duik');
    cy.get('[data-cy=activiteitDatum]').type('2025-09-01T08:30');
    cy.get('[data-cy=activiteitPlaats]').type('gavers');
    cy.get('[data-cy=activiteitAantalPlaatsen]').type('10');
    cy.get('[data-cy=activiteitIsJeugd]').check();
    cy.get('[data-cy=activiteitSubmit]').click();

    // check if activiteit has been added
    cy.visit('http://localhost:5173/activiteiten');
    cy.get('[data-cy=activiteiten]').should('have.length', 1);
  });

  it('should schrijf in', () => {
    cy.visit('http://localhost:5173/activiteiten');
    cy.get('[data-cy=schrijf_in]').eq(0).click();
    cy.visit('http://localhost:5173/inschrijvingen');
    cy.get('[data-cy=inschrijving]').should('have.length', 1);
  });

  it('should schrijf uit', () => {
    cy.visit('http://localhost:5173/inschrijvingen');
    cy.get('[data-cy=schrijf_uit]').eq(0).click();
    cy.visit('http://localhost:5173/inschrijvingen');
    cy.get('[data-cy=inschrijving]').should('have.length', 0);
        
  });
    
  it('should remove the activiteit', () => {
    cy.visit('http://localhost:5173/activiteiten');
    cy.get('[data-cy=activiteitVerwijderKnop]').eq(0).click();
    cy.get('[data-cy=activiteiten]').should('have.length', 0);
  });
});
