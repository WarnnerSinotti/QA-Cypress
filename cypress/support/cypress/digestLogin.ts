import { digestAuthPage } from 'cypress/pages/digestAuth.page';

declare global {
    namespace Cypress {
        interface Chainable {
            loginDigestAuth(username: string, password: string): typeof loginDigestAuth;
        }
    }
}

export const loginDigestAuth = (username: string, password: string) => {
    digestAuthPage.autenticar(username, password);
};
