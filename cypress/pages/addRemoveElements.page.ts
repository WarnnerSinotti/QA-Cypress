import { homePage } from 'cypress/pages/home.page';
import { validarInexistente } from 'cypress/assertions/ui.assertions';

class AddRemoveElementsPage {
    abrir(): void {
        homePage.abrirExemplo(2, 'Add/Remove Elements');
    }

    adicionarERemover(quantidade: number): void {
        for (let i = 0; i <= quantidade; i++) {
            cy.get('[onclick="addElement()"]').click();
        }
        for (let i = 0; i <= quantidade; i++) {
            cy.get('#elements > :nth-child(1)').click();
        }
    }

    validarSemElementos(): void {
        validarInexistente('#elements > :nth-child(1)');
    }
}

export const addRemoveElementsPage = new AddRemoveElementsPage();
