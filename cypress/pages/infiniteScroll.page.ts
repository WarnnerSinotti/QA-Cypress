import { validarTextoContem, validarUrlInclui } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class InfiniteScrollPage {
    abrir(): void {
        homePage.visitar('/infinite_scroll');
        validarUrlInclui('infinite_scroll');
    }

    carregarBlocos(): void {
        validarTextoContem('h3', 'Infinite Scroll');
        cy.scrollUntilElementVisible('.jscroll-added', 4);
    }
}

export const infiniteScrollPage = new InfiniteScrollPage();
