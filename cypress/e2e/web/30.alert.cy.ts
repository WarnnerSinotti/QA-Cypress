import { assertionAlert } from 'cypress/assertions/assertionsGlobal';
import { javascriptAlertsPage } from 'cypress/pages/javascriptAlerts.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-030', () => {
    const text = 'Test Cypress';

    beforeEach(() => {
        javascriptAlertsPage.abrir();
    });

    registrarCaso('WEB-030-01', () => {
        javascriptAlertsPage.validarTitulo();
        javascriptAlertsPage.dispararAlert();
        assertionAlert('You successfully clicked an alert');
    });

    registrarCaso('WEB-030-02', () => {
        javascriptAlertsPage.validarTitulo();
        javascriptAlertsPage.dispararConfirm();
        assertionAlert('You clicked: Ok');
    });

    registrarCaso('WEB-030-03', () => {
        javascriptAlertsPage.validarTitulo();
        javascriptAlertsPage.dispararPrompt(text);
        assertionAlert(text);
    });
});
