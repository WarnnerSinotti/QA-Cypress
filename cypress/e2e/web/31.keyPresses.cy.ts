import { assertionAlert } from 'cypress/assertions/assertionsGlobal';
import { keyPressesPage } from 'cypress/pages/keyPresses.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-031', () => {
    beforeEach(() => {
        keyPressesPage.abrir();
    });

    registrarCaso('WEB-031-01', () => {
        keyPressesPage.digitar('Cypress');
        assertionAlert('S');
    });
});
