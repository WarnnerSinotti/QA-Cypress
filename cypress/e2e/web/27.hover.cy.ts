import { hoversPage } from 'cypress/pages/hovers.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-027', () => {
    beforeEach(() => {
        hoversPage.abrir();
    });

    registrarCaso('WEB-027-01', () => {
        hoversPage.validarNomes();
    });

    registrarCaso('WEB-027-02', () => {
        hoversPage.abrirPerfis();
    });
});
