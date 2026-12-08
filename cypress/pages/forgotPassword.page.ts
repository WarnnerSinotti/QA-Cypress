import { homePage } from 'cypress/pages/home.page';

class ForgotPasswordPage {
    abrir(): void {
        homePage.abrirPorHref('/forgot_password', 'Forgot Password');
    }

    recuperar(email: string): void {
        cy.intercept('POST', 'https://the-internet.herokuapp.com/forgot_password').as('forgotPassword');
        cy.get('h2').should('contain.text', 'Forgot Password');
        cy.get('[id="email"]').invoke('val', email);
        cy.get('[id="form_submit"]').contains('Retrieve password').click();
        cy.wait('@forgotPassword').its('response.statusCode').should('eq', 500);
    }
}

export const forgotPasswordPage = new ForgotPasswordPage();
