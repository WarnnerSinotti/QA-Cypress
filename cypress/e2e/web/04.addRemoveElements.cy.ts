import { addRemoveElementsPage } from 'cypress/pages/addRemoveElements.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-004', () => {
    beforeEach(() => {
        addRemoveElementsPage.abrir();
    });

    registrarCaso('WEB-004-01', () => {
        addRemoveElementsPage.adicionarERemover(10);
        addRemoveElementsPage.validarSemElementos();
    });
});
