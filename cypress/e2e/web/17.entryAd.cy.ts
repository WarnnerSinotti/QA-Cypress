import { entryAdPage } from 'cypress/pages/entryAd.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-017', () => {
    beforeEach(() => {
        entryAdPage.abrir();
    });

    registrarCaso('WEB-017-01', () => {
        entryAdPage.validarModal();
    });
});
