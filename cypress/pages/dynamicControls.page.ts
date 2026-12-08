import { homePage } from 'cypress/pages/home.page';

class DynamicControlsPage {
    abrir(): void {
        homePage.abrirExemplo(13, 'Dynamic Controls');
    }

    validarTextos(): void {
        cy.get('h4').should('contain.text', 'Dynamic Controls');
        cy.get('.example > :nth-child(2)').should(
            'include.text',
            'This example demonstrates when elements (e.g., checkbox, input field, etc.) are changed asynchronously.'
        );
        cy.get('.example > :nth-child(3)').should('include.text', 'Remove/add');
        cy.get('.example > :nth-child(8)').should('include.text', 'Enable/disable');
    }

    removerCheckbox(): void {
        cy.get('h4').should('contain.text', 'Dynamic Controls');
        cy.get('#checkbox > input').check();
        cy.get('#checkbox-example > button').contains('Remove').click();
        cy.get('#checkbox > input').should('not.exist');
        cy.get('#checkbox-example > button').should('contain.text', 'Add');
    }

    habilitarInput(nome: string): void {
        cy.get('h4').should('contain.text', 'Dynamic Controls');
        cy.get('#input-example > input').should('be.disabled');
        cy.get('#input-example > button').contains('Enable').click();
        cy.get('#input-example > input').should('be.enabled').type(nome);
        cy.get('#message').should('contain.text', `It's enabled!`);
    }
}

export const dynamicControlsPage = new DynamicControlsPage();
