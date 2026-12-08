import { validarTitulo } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class DisappearingElementsPage {
    abrir(baseUrl: string): void {
        cy.visit(baseUrl);
        homePage.selecionarExemplo(9, 'Disappearing Elements');
    }

    validarItens(): void {
        validarTitulo('Disappearing Elements');
        cy.get('ul > li').eq(0).contains('Home');
        cy.get('ul > li').eq(1).contains('About');
        cy.get('ul > li').eq(2).contains('Contact Us');
        cy.get('ul > li').eq(3).contains('Portfolio');

        cy.get('ul > li').then((lis) => {
            const lengthOfLi = lis.length;
            cy.log(`O número de elementos <li> é: ${lengthOfLi}`);

            if (lengthOfLi === 5) {
                cy.get('ul > li').eq(4).contains('Gallery');
            }
        });
    }

    navegarItens(baseUrl: string): void {
        validarTitulo('Disappearing Elements');
        cy.get('ul > li').eq(0).contains('Home').click();
        cy.url().should('contain', baseUrl);
        cy.go('back');
        cy.get('ul > li').eq(1).contains('About').click();
        cy.url().should('contain', baseUrl + '/about');
        cy.go('back');
        cy.get('ul > li').eq(2).contains('Contact Us').click();
        cy.url().should('contain', baseUrl + '/contact-us');
        cy.go('back');
        cy.get('ul > li').eq(3).contains('Portfolio').click();
        cy.url().should('contain', baseUrl + '/portfolio');
        cy.go('back');

        cy.get('ul > li').then((lis) => {
            const lengthOfLi = lis.length;
            cy.log(`O número de elementos <li> é: ${lengthOfLi}`);

            if (lengthOfLi === 5) {
                cy.get('ul > li').eq(4).contains('Gallery').click();
                cy.url().should('contain', baseUrl + '/gallery');
                cy.go('back');
            }
        });
    }
}

export const disappearingElementsPage = new DisappearingElementsPage();
