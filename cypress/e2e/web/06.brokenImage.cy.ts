import { validarImagemCarregada, validarImagemQuebrada } from 'cypress/assertions/ui.assertions';
import { brokenImagesPage } from 'cypress/pages/brokenImages.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-006', () => {
    beforeEach(() => {
        brokenImagesPage.abrir();
    });

    registrarCaso('WEB-006-01', () => {
        validarImagemCarregada('[src="img/avatar-blank.jpg"]');
    });

    registrarCaso('WEB-006-02', () => {
        validarImagemQuebrada('[src="asdf.jpg"]');
        validarImagemQuebrada('[src="hjkl.jpg"]');
    });
});
