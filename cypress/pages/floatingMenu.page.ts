import { validarTextoContem, validarUrlInclui } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class FloatingMenuPage {
    abrir(): void {
        homePage.abrirPorHref('/floating_menu', 'Floating Menu');
    }

    navegarMenu(): void {
        validarTextoContem('h3', 'Floating Menu');
        cy.scrollTo('bottom');
        this.abrirAncora('#home', 'floating_menu#home');
        this.abrirAncora('#news', 'floating_menu#news');
        this.abrirAncora('#contact', 'floating_menu#contact');
        this.abrirAncora('#about', 'floating_menu#about');
    }

    private abrirAncora(href: string, url: string): void {
        cy.get(`[href="${href}"]`).should('be.visible').click();
        validarUrlInclui(url);
    }
}

export const floatingMenuPage = new FloatingMenuPage();
