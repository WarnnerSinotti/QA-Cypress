import { validarAssinaturaNoPdf, validarPaginasNoPdf, validarTextoNoPdf } from 'cypress/assertions/pdf.assertions';

declare global {
    namespace Cypress {
        interface Chainable {
            validarPaginasNoPdf(filePath: string, numberPages: number): typeof validarPaginasNoPdf;
            validarTextoNoPdf(filePath: string, text: string): typeof validarTextoNoPdf;
            validarAssinaturaNoPdf(filePath: string): typeof validarAssinaturaNoPdf;
        }
    }
}

export { validarAssinaturaNoPdf, validarPaginasNoPdf, validarTextoNoPdf };
