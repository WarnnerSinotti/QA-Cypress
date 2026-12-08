import { validarTextoContem, validarUrlInclui } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class HoversPage {
    abrir(): void {
        homePage.visitar('/hovers');
        validarUrlInclui('hovers');
    }

    validarNomes(): void {
        validarTextoContem('h3', 'Hovers');
        for (let index = 0; index < 3; index++) {
            const userCount = 1 + index;
            cy.get('.figure').eq(index).realHover().contains(`name: user${userCount}`);
        }
    }

    abrirPerfis(): void {
        validarTextoContem('h3', 'Hovers');
        for (let index = 0; index < 3; index++) {
            const userCount = 1 + index;
            cy.get('.figure').eq(index).realHover().contains('View profile').click();
            cy.get('h1').should('have.text', 'Not Found');
            validarUrlInclui(`users/${userCount}`);
            cy.go('back');
        }
    }
}

export const hoversPage = new HoversPage();
