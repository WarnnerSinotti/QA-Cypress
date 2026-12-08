import { dynamicLoadingPage } from 'cypress/pages/dynamicLoading.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-016', () => {
    beforeEach(() => {
        dynamicLoadingPage.abrir();
    });

    registrarCaso('WEB-016-01', () => {
        dynamicLoadingPage.carregarElementoOculto();
    });

    registrarCaso('WEB-016-02', () => {
        dynamicLoadingPage.carregarElementoRenderizado();
    });
});
