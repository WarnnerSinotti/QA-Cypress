import { validarTextoContem, validarUrlInclui } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class JavascriptAlertsPage {
    abrir(): void {
        homePage.visitar('/javascript_alerts');
        validarUrlInclui('/javascript_alerts');
    }

    validarTitulo(): void {
        validarTextoContem('h3', 'JavaScript Alerts');
    }

    dispararAlert(): void {
        cy.get('[onclick="jsAlert()"]').should('be.visible').click();
    }

    dispararConfirm(): void {
        cy.get('[onclick="jsConfirm()"]').should('be.visible').click();
    }

    dispararPrompt(texto: string): void {
        cy.window().then((win) => {
            cy.stub(win, 'prompt').returns(texto);
        });
        cy.get('[onclick="jsPrompt()"]').should('be.visible').click();
    }
}

export const javascriptAlertsPage = new JavascriptAlertsPage();
