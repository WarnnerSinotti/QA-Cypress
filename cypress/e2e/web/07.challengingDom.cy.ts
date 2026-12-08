import { challengingDomPage } from 'cypress/pages/challengingDom.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-007', () => {
    beforeEach(() => {
        challengingDomPage.abrir();
    });

    registrarCaso('WEB-007-01', () => {
        challengingDomPage.validarCabecalhos(['Lorem', 'Ipsum', 'Dolor', 'Sit', 'Amet', 'Diceret', 'Action']);
    });

    registrarCaso('WEB-007-02', () => {
        challengingDomPage.validarSegundaColuna();
    });

    registrarCaso('WEB-007-03', () => {
        challengingDomPage.validarCoresDosBotoes();
    });
});
