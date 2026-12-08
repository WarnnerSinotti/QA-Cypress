import { validarTextoContem, validarUrlInclui } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class KeyPressesPage {
    abrir(): void {
        homePage.visitar('/key_presses?');
        validarUrlInclui('/key_presses?');
    }

    digitar(texto: string): void {
        validarTextoContem('h3', 'Key Presses');
        cy.get('[id="target"]').should('be.visible').type(texto);
    }
}

export const keyPressesPage = new KeyPressesPage();
