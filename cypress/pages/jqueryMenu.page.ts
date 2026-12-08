import { validarTextoContem, validarUrlInclui } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class JqueryMenuPage {
    abrir(): void {
        homePage.visitar('/jqueryui/menu');
        validarUrlInclui('/jqueryui/menu');
    }

    baixarPdf(): void {
        validarTextoContem('h3', 'JQueryUI - Menu');
        cy.get('[tabindex="0"]').find('li').contains('Disabled');
        cy.get('[tabindex="0"]').find('li').contains('Enabled').click();
        cy.get('[tabindex="0"]').find('li').contains('Download').click();
        cy.get('[role="menuitem"]').contains('PDF').click({ force: true });
        cy.readFile('cypress/downloads/menu.pdf').should('exist');
    }
}

export const jqueryMenuPage = new JqueryMenuPage();
