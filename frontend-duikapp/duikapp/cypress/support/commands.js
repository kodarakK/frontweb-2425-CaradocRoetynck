// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('login', (email, password) => {
  Cypress.log({
    displayName: 'login',
  });

  cy.visit('http://localhost:5173/login');

  cy.get('[data-cy=loginEmail]').clear();
  cy.get('[data-cy=loginEmail]').type(email);

  cy.get('[data-cy=loginPassword]').clear();
  cy.get('[data-cy=loginPassword]').type(password);

  cy.intercept('http://localhost:9000/api/sessions',
    (req) => {
      req.on('response', (res) => {
        res.setDelay(4000);
      });
    },
  ).as('slow_response');
  cy.get('[data-cy=loginSubmit]').click();
  cy.wait('@slow_response');
});

Cypress.Commands.add('logout', () => {
  Cypress.log({
    displayName: 'logout',
  });

  cy.visit('http://localhost:5173');
  cy.get('[data-cy=logout_btn]').click();
});