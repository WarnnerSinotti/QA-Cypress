import { validarTextoContem } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class DragAndDropPage {
    abrir(): void {
        homePage.abrirExemplo(10, 'Drag and Drop');
    }

    trocarColunas(): void {
        validarTextoContem('h3', 'Drag and Drop');
        const dataTransfer = new DataTransfer();
        cy.contains('A').trigger('dragstart', { dataTransfer });
        cy.contains('B').trigger('drop', { dataTransfer });
        cy.get('#column-a').should('contain.text', 'B');
        cy.get('#column-b').should('contain.text', 'A');
    }
}

export const dragAndDropPage = new DragAndDropPage();
