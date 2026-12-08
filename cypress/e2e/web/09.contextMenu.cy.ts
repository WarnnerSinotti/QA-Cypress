import { contextMenuPage } from 'cypress/pages/contextMenu.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-009', () => {
    beforeEach(() => {
        contextMenuPage.abrir();
    });

    registrarCaso('WEB-009-01', () => {
        contextMenuPage.abrirMenuDeContexto();
    });
});
