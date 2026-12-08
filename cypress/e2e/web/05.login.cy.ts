import { basicAuthPage } from 'cypress/pages/basicAuth.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-005', () => {
    const username: string = Cypress.env('USERNAME');
    const password: string = Cypress.env('PASSWORD');
    const url = Cypress.env('BASE_URL') + '/basic_auth';

    registrarCaso('WEB-005-01', () => {
        basicAuthPage.visitarComCredenciaisNaUrl(username, password);
        basicAuthPage.validarAcesso();
    });

    registrarCaso('WEB-005-02', () => {
        basicAuthPage.visitarComHeader(url);
        basicAuthPage.validarAcesso();
    });
});
