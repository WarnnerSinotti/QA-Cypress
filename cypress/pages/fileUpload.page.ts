import { validarTextoContem, validarVisivel } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class FileUploadPage {
    abrir(): void {
        homePage.abrirExemplo(18, 'File Upload');
    }

    enviarArquivo(arquivo: string): void {
        cy.intercept('POST', '/upload').as('uploadRequest');
        validarTextoContem('h3', 'File Upload');
        cy.get('[id="file-upload"]').attachFile(arquivo);
        cy.get('[id="file-submit"]').click();
        cy.wait('@uploadRequest').then((interception) => {
            expect(interception.response.statusCode).to.equal(200);
        });
        validarTextoContem('h3', 'File Uploaded!');
        validarVisivel('#uploaded-files');
    }

    enviarPorArraste(): void {
        cy.intercept('POST', '/upload').as('uploadRequest');
        validarTextoContem('h3', 'File Upload');
        cy.get('[id="file-submit"]').click();
        cy.wait('@uploadRequest').then((interception) => {
            expect(interception.response.statusCode).to.equal(200);
        });
        validarTextoContem('h3', 'File Uploaded!');
        validarVisivel('#uploaded-files');
    }

    enviarSemArquivo(): void {
        cy.intercept('POST', '/upload').as('uploadRequest');
        validarTextoContem('h3', 'File Upload');
        cy.get('[id="file-submit"]').click();
        cy.wait('@uploadRequest').then((interception) => {
            expect(interception.response.statusCode).to.equal(500);
        });
        validarTextoContem('h1', 'Internal Server Error');
    }
}

export const fileUploadPage = new FileUploadPage();
