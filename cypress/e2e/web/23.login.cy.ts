import { loginPage } from 'cypress/pages/login.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-023', () => {
    const username = 'tomsmith';
    const password = 'SuperSecretPassword!';
    const invalidUserName = 'Invalid';
    const invalidPassword = 'Invalid';

    beforeEach(() => {
        loginPage.abrir();
    });

    registrarCaso('WEB-023-01', () => {
        loginPage.autenticar(invalidUserName, password, 'Your username is invalid!');
    });

    registrarCaso('WEB-023-02', () => {
        loginPage.autenticar(username, invalidPassword, 'Your password is invalid!');
    });

    registrarCaso('WEB-023-03', () => {
        loginPage.autenticar(username, password, 'You logged into a secure area!');
        loginPage.validarAreaSegura();
    });

    registrarCaso('WEB-023-04', () => {
        loginPage.autenticar(username, password, 'You logged into a secure area!');
        loginPage.sair();
    });
});
