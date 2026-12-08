import { dropdownPage } from 'cypress/pages/dropdown.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-013', () => {
    beforeEach(() => {
        dropdownPage.abrir();
    });

    registrarCaso('WEB-013-01', () => {
        dropdownPage.selecionarOpcoes();
    });
});
