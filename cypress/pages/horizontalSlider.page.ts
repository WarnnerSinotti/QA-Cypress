import { validarTextoContem, validarUrlInclui } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class HorizontalSliderPage {
    abrir(): void {
        homePage.abrirPorHref('/horizontal_slider');
        validarUrlInclui('horizontal_slider');
    }

    percorrerValores(): void {
        validarTextoContem('h3', 'Horizontal Slider');

        for (let index = 0; index <= 5; index++) {
            cy.get('input[type="range"]').invoke('val', index).trigger('change');
            cy.get('#range').should('have.text', index);
        }

        for (let index = 5; index >= 0; index--) {
            cy.get('input[type="range"]').invoke('val', index).trigger('change');
            cy.get('#range').should('have.text', index);
        }
    }
}

export const horizontalSliderPage = new HorizontalSliderPage();
