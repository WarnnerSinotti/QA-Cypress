import { validarTitulo } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class CheckboxesPage {
    abrir(): void {
        homePage.abrirExemplo(6, 'Checkboxes');
    }

    exercitar(): void {
        validarTitulo('Checkboxes');
        cy.get('#checkboxes > :nth-child(1)').should('not.be.checked').click();
        cy.get('#checkboxes > :nth-child(3)').should('be.checked').click();
        cy.get('[type="checkbox"]').eq(0).check();
        cy.get('[type="checkbox"]').eq(1).check();
    }
}

export const checkboxesPage = new CheckboxesPage();
