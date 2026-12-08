import { validarTitulo } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class ContextMenuPage {
    abrir(): void {
        homePage.abrirExemplo(7, 'Context Menu');
    }

    abrirMenuDeContexto(): void {
        validarTitulo('Context Menu');
        cy.get('#hot-spot').rightclick();
        cy.on('window:alert', (alertText) => {
            expect(alertText).to.equal('You selected a context menu');
        });
    }
}

export const contextMenuPage = new ContextMenuPage();
