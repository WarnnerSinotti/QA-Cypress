import { homePage } from 'cypress/pages/home.page';

class LoginPage {
    abrir(): void {
        homePage.abrirPorHref('/login', 'Form Authentication');
    }

    autenticar(username: string, password: string, mensagem: string): void {
        cy.intercept('POST', 'https://the-internet.herokuapp.com/authenticate').as('authentication');
        cy.get('[id="username"]').type(username);
        cy.get('[id="password"]').type(password);
        cy.get('[type="submit"]').should('contain', 'Login').click();
        cy.wait('@authentication').its('response.statusCode').should('eq', 303);
        cy.get('[id="flash"]').should('be.visible').should('contain.text', mensagem);
    }

    validarAreaSegura(): void {
        cy.get('h2').should('contain.text', 'Secure Area');
        cy.get('.subheader').should('contain.text', 'Welcome to the Secure Area. When you are done click logout below.');
    }

    sair(): void {
        cy.get('[href="/logout"]').should('be.visible').click();
        cy.get('[id="username"]').should('be.visible');
    }
}

export const loginPage = new LoginPage();
