import { framesPage } from 'cypress/pages/frames.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-024', () => {
    beforeEach(() => {
        framesPage.abrir();
    });

    registrarCaso('WEB-024-01', () => {
        framesPage.validarNestedFrames();
    });

    registrarCaso('WEB-024-02', () => {
        framesPage.validarIframe();
    });
});
