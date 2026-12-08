import { homePage } from 'cypress/pages/home.page';

class AbTestingPage {
    abrir(): void {
        homePage.abrirExemploSemAncora(1, 'A/B Testing');
    }

    abrirElementalNaMesmaAba(): void {
        cy.get('.large-4 > div > a').invoke('removeAttr', 'target').click();
    }

    validarTituloElemental(): void {
        cy.get('.hero__title').should('contain.text', 'Elemental Selenium');
    }
}

export const abTestingPage = new AbTestingPage();
