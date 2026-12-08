export const validarTextoContem = (seletor: string, texto: string): void => {
    cy.get(seletor).should('contain.text', texto);
};

export const validarTextoInclui = (seletor: string, texto: string): void => {
    cy.get(seletor).should('include.text', texto);
};

export const validarVisivel = (seletor: string): void => {
    cy.get(seletor).should('be.visible');
};

export const validarOculto = (seletor: string): void => {
    cy.get(seletor).should('not.be.visible');
};

export const validarInexistente = (seletor: string): void => {
    cy.get(seletor).should('not.exist');
};

export const validarUrlContem = (trecho: string): void => {
    cy.url().should('contain', trecho);
};

export const validarUrlInclui = (trecho: string): void => {
    cy.url().should('include', trecho);
};

export const validarTitulo = (texto: string, seletor = 'h3'): void => {
    cy.get(seletor).should('contain.text', texto);
};

export const validarImagemCarregada = (seletor: string): void => {
    cy.get(seletor).should('be.visible').and('have.prop', 'naturalWidth').should('be.greaterThan', 0);
};

export const validarImagemQuebrada = (seletor: string): void => {
    cy.get(seletor).should('be.visible').and('have.prop', 'naturalWidth').should('eq', 0);
};
