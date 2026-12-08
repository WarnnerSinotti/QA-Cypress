import { windowsPage } from 'cypress/pages/windows.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-032', () => {
    beforeEach(() => {
        windowsPage.abrir();
    });

    registrarCaso('WEB-032-01', () => {
        windowsPage.abrirNaMesmaAba();
    });
});
