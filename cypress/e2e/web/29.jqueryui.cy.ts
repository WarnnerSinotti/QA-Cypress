import { jqueryMenuPage } from 'cypress/pages/jqueryMenu.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-029', () => {
    beforeEach(() => {
        jqueryMenuPage.abrir();
    });

    registrarCaso('WEB-029-01', () => {
        jqueryMenuPage.baixarPdf();
    });
});
