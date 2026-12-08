export const validarPaginasNoPdf = (filePath: string, numberPages: number): void => {
    cy.task<number>('readPdfGetNumPages', `${filePath}`).then((totalPages) => {
        cy.log(`O PDF possui ${totalPages} página(s).`);
        expect(totalPages).to.be.eq(numberPages);
    });
};

export const validarTextoNoPdf = (filePath: string, text: string): void => {
    cy.task<string>('readPdf', `${filePath}`).should('contain', text);
};

export const validarAssinaturaNoPdf = (filePath: string): void => {
    cy.task('readPdfGetSignature', filePath).then((hasSignature) => {
        if (hasSignature) {
            cy.log('O arquivo PDF possui assinatura.');
            cy.log('true', hasSignature);
        } else {
            cy.log('O arquivo PDF não possui assinatura.');
            cy.log('false', hasSignature);
        }
    });
};
