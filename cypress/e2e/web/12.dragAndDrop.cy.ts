import { dragAndDropPage } from 'cypress/pages/dragAndDrop.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-012', () => {
    beforeEach(() => {
        dragAndDropPage.abrir();
    });

    registrarCaso('WEB-012-01', () => {
        dragAndDropPage.trocarColunas();
    });
});
