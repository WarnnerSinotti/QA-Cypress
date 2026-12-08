import { validarTextoInclui } from 'cypress/assertions/ui.assertions';

class BasicAuthPage {
    visitarComCredenciaisNaUrl(username: string, password: string): void {
        cy.visit(`https://${username}:${password}@the-internet.herokuapp.com/basic_auth`);
    }

    visitarComHeader(url: string): void {
        cy.visit(url, {
            headers: {
                authorization: 'Basic YWRtaW46YWRtaW4=',
            },
            failOnStatusCode: false,
        });
    }

    validarAcesso(): void {
        validarTextoInclui('p', 'Congratulations! You must have the proper credentials.');
    }
}

export const basicAuthPage = new BasicAuthPage();
