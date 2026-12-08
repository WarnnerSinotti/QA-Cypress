import { infiniteScrollPage } from 'cypress/pages/infiniteScroll.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-028', () => {
    beforeEach(() => {
        infiniteScrollPage.abrir();
    });

    registrarCaso('WEB-028-01', () => {
        infiniteScrollPage.carregarBlocos();
    });
});
