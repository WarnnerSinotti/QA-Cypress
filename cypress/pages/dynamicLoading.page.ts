import { validarTextoContem } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class DynamicLoadingPage {
    abrir(): void {
        homePage.abrirExemplo(14, 'Dynamic Loading');
        validarTextoContem('h3', 'Dynamically Loaded Page Elements');
    }

    carregarElementoOculto(): void {
        cy.contains('Element on page that is hidden').should('be.exist').click();
        this.aguardarHelloWorld();
    }

    carregarElementoRenderizado(): void {
        cy.contains('Element rendered after the fact').should('be.visible').click();
        this.aguardarHelloWorld();
    }

    private aguardarHelloWorld(): void {
        cy.get('button').should('be.visible').click();
        cy.get('#loading').should('be.visible');
        cy.get('#finish > h4').should('be.visible').should('include.text', 'Hello World!');
    }
}

export const dynamicLoadingPage = new DynamicLoadingPage();
