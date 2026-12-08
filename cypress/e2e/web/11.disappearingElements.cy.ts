import { disappearingElementsPage } from 'cypress/pages/disappearingElements.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-011', () => {
    const url = Cypress.env('BASE_URL');

    beforeEach(() => {
        disappearingElementsPage.abrir(url);
    });

    registrarCaso('WEB-011-01', () => {
        disappearingElementsPage.validarItens();
    });

    registrarCaso('WEB-011-02', () => {
        disappearingElementsPage.navegarItens(url);
    });
});
