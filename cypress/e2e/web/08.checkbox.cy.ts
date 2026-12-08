import { checkboxesPage } from 'cypress/pages/checkboxes.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-008', () => {
    beforeEach(() => {
        checkboxesPage.abrir();
    });

    registrarCaso('WEB-008-01', () => {
        checkboxesPage.exercitar();
    });
});
