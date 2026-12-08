import { exitIntentPage } from 'cypress/pages/exitIntent.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-018', () => {
    beforeEach(() => {
        exitIntentPage.abrir();
    });

    registrarCaso('WEB-018-01', () => {
        exitIntentPage.dispararModal();
    });
});
