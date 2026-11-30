import { BeforeStep } from '@badeball/cypress-cucumber-preprocessor';

// Exibe cada passo do Gherkin (Dado, Quando, Então) de forma destacada no Command Log do Cypress
BeforeStep(({ pickleStep }) => {
  cy.log(`👉 **${pickleStep.text}**`);
});

