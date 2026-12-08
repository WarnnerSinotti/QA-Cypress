import { homePage } from 'cypress/pages/home.page';

class ExitIntentPage {
    abrir(): void {
        homePage.abrirExemplo(16, 'Exit Intent');
    }

    dispararModal(): void {
        cy.get('.example > h3').should('be.visible');
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const middleX = screenWidth / 2;
        const middleY = screenHeight / 2;

        cy.get('body').realMouseMove(middleX, middleY);
        cy.get('body').realMouseMove(middleX, middleY - 100);
        cy.get('.modal').should('be.visible');
        cy.get('.modal-title').should('contain.text', 'This is a modal');
        cy.get('.modal-footer').contains('Close').click();
    }
}

export const exitIntentPage = new ExitIntentPage();
