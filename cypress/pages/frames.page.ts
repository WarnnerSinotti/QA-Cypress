import { homePage } from 'cypress/pages/home.page';

class FramesPage {
    abrir(): void {
        homePage.abrirPorHref('/frames', 'Frames');
    }

    validarNestedFrames(): void {
        cy.get('[href="/nested_frames"]').should('contain.text', 'Nested Frames').click();
        cy.get('frame[name="frame-top"]')
            .its('0.contentDocument.body')
            .should('not.be.empty')
            .then(cy.wrap)
            .find('[name="frame-left"]')
            .its('0.contentDocument.body')
            .should('not.be.empty')
            .then(cy.wrap)
            .should('contain', 'LEFT');
    }

    validarIframe(): void {
        cy.get('[href="/iframe"]').should('contain.text', 'iFrame').click();
        cy.get('[id="content"]').should('be.visible');
    }
}

export const framesPage = new FramesPage();
