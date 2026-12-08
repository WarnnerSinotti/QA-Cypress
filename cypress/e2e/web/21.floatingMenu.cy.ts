import { floatingMenuPage } from 'cypress/pages/floatingMenu.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-021', () => {
    beforeEach(() => {
        floatingMenuPage.abrir();
    });

    registrarCaso('WEB-021-01', () => {
        floatingMenuPage.navegarMenu();
    });
});
