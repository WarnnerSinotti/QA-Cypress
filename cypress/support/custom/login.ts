import { loginPage } from 'cypress/pages/login.page';

declare global {
    namespace Cypress {
        interface Chainable {
            login(username: string, password: string, messageStatusCode: string): typeof login;
        }
    }
}

export const login = (username: string, password: string, messageStatusCode: string) => {
    loginPage.autenticar(username, password, messageStatusCode);
};
