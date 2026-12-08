import { validarAssinaturaNoPdf, validarPaginasNoPdf, validarTextoNoPdf } from 'cypress/assertions/pdf.assertions';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-001', () => {
    const filePath = 'cypress/fixtures/document.pdf';
    const totalPages = 3;
    const text = 'Cypress';

    registrarCaso('WEB-001-01', () => {
        validarPaginasNoPdf(filePath, totalPages);
    });

    registrarCaso('WEB-001-02', () => {
        validarTextoNoPdf(filePath, text);
    });

    registrarCaso('WEB-001-03', () => {
        validarAssinaturaNoPdf(filePath);
    });
});
