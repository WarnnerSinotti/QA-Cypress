class HomePage {
    visitar(caminho = '/'): void {
        cy.visit(caminho);
    }

    abrirExemplo(indice: number, rotulo: string): void {
        this.visitar('/');
        cy.get(`ul > :nth-child(${indice}) > a`).should('contain.text', rotulo).click();
    }

    abrirExemploSemAncora(indice: number, rotulo: string): void {
        this.visitar('/');
        cy.get(`ul > :nth-child(${indice})`).contains(rotulo).click();
    }

    abrirPorHref(href: string, rotulo?: string): void {
        this.visitar('/');
        if (rotulo) {
            cy.get(`[href="${href}"]`).should('contain.text', rotulo).click();
            return;
        }
        cy.get(`[href="${href}"]`).click();
    }

    clicarExemplo(indice: number): void {
        cy.get(`ul > :nth-child(${indice}) > a`).click();
    }

    selecionarExemplo(indice: number, rotulo: string): void {
        cy.get(`ul > :nth-child(${indice}) > a`).should('contain.text', rotulo).click();
    }

    validarBoasVindas(): void {
        cy.get('.heading').should('contain.text', 'Welcome to the-internet');
    }
}

export const homePage = new HomePage();
