import { homePage } from 'cypress/pages/home.page';

class BrokenImagesPage {
    abrir(): void {
        homePage.abrirExemplo(4, 'Broken Images');
    }
}

export const brokenImagesPage = new BrokenImagesPage();
