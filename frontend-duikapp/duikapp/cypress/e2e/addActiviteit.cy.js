describe('voeg een activiteit toe en verwijder een activiteit', () => {
    it('should add a activiteit', () => {
	// go to add page
	cy.visit('http://localhost:5173/activiteiten/add');

	// populate values
	cy.get('[data-cy=activiteitType]').select(2);
	cy.get('[data-cy=activiteitNaam]').type("duik");
	cy.get('[data-cy=activiteitBeschrijving]').type("duik");
	cy.get('[data-cy=activiteitDatum]').type('2025-06-01T08:30');
	cy.get('[data-cy=activiteitPlaats]').type('gavers');
	cy.get('[data-cy=activiteitAantalPlaatsen]').type('10');
	cy.get('[data-cy=activiteitIsJeugd]').check();
	cy.get('[data-cy=activiteitSubmit]').click();

	// check if activiteit has been added	
	cy.get('[data-cy=activiteiten]').should('have.length', 9);
    }); 

    it('should remove the transaction', () => {
	cy.visit('http://localhost:5173/activiteiten');
	cy.get('[data-cy=activiteitVerwijderKnop]').eq(7).click();
	cy.get('[data-cy=activiteiten]').should('have.length', 8);
    });
});
