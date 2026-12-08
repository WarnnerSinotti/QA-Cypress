import { validarTextoContem, validarUrlInclui } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class WindowsPage {
    abrir(): void {
        homePage.visitar('/windows');
        validarUrlInclui('/windows');
    }

    abrirNaMesmaAba(): void {
        validarTextoContem('h3', 'Opening a new window');
        cy.get('a[href="/windows/new"]').invoke('removeAttr', 'target').click();
        validarTextoContem('h3', 'New Window');
    }
}

export const windowsPage = new WindowsPage();
