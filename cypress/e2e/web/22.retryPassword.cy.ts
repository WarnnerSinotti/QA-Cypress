import { forgotPasswordPage } from 'cypress/pages/forgotPassword.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-022', () => {
    const email = 'test@gmail.com';

    beforeEach(() => {
        forgotPasswordPage.abrir();
    });

    registrarCaso('WEB-022-01', () => {
        forgotPasswordPage.recuperar(email);
    });
});
