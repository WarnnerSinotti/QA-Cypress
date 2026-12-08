import { dynamicContentPage } from 'cypress/pages/dynamicContent.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-014', () => {
    beforeEach(() => {
        dynamicContentPage.abrir();
    });

    registrarCaso('WEB-014-01', () => {
        dynamicContentPage.validarTrocaDeConteudo();
    });
});
