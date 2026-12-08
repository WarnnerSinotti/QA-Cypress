import { homePage } from 'cypress/pages/home.page';

class DigestAuthPage {
    autenticar(username: string, password: string): void {
        cy.request({
            method: 'GET',
            url: 'https://the-internet.herokuapp.com/digest_auth',
            auth: {
                user: username,
                pass: password,
                type: 'digest',
            },
            failOnStatusCode: false,
        }).then((response) => {
            expect(response.status).to.eq(200);
        });
    }

    visitar(): void {
        cy.visit('https://the-internet.herokuapp.com/digest_auth');
    }

    abrirPeloMenu(): void {
        homePage.clicarExemplo(8);
    }

    validarSucesso(): void {
        cy.contains('Congratulations!').should('be.visible');
    }
}

export const digestAuthPage = new DigestAuthPage();
