import { validarTextoContem } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class DynamicContentPage {
    abrir(): void {
        homePage.abrirExemplo(12, 'Dynamic Content');
    }

    validarTrocaDeConteudo(): void {
        validarTextoContem('h3', 'Dynamic Content');
        cy.get('img').and('have.prop', 'naturalWidth').should('be.greaterThan', 0);

        cy.get('#content > :nth-child(7) > .large-10')
            .invoke('text')
            .then((text) => {
                const value1 = text;
                cy.get(':nth-child(3) > a').click();
                cy.get('#content > :nth-child(7) > .large-10')
                    .invoke('text')
                    .then((textAtualizado) => {
                        const value2 = textAtualizado;
                        expect(value1).not.be.eq(value2);
                    });
            });
    }
}

export const dynamicContentPage = new DynamicContentPage();
