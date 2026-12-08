import { validarTextoContem } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class DropdownPage {
    abrir(): void {
        homePage.abrirExemplo(11, 'Dropdown');
    }

    selecionarOpcoes(): void {
        validarTextoContem('h3', 'Dropdown');
        cy.get('#dropdown').select(1);
        cy.get('#dropdown').should('contain.text', 'Option 1');
        cy.get('#dropdown').select(2);
        cy.get('#dropdown').should('contain.text', 'Option 2');
    }
}

export const dropdownPage = new DropdownPage();
