import { homePage } from 'cypress/pages/home.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-002', () => {
    const url = Cypress.env('BASE_URL') ? Cypress.env('BASE_URL') : 'https://the-internet.herokuapp.com/';

    registrarCaso('WEB-002-01', () => {
        homePage.visitar(url);
        homePage.validarBoasVindas();
    });
});
