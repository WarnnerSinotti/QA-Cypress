import { findCase, findSuite } from 'cypress/support/catalog/testCatalog';

let activeSuite = '';

const suiteCodeFrom = (caseCode: string): string => {
    return caseCode.split('-').slice(0, 2).join('-');
};

const specMatches = (specFile: string): boolean => {
    const specName = Cypress.spec?.name ?? '';
    const relative = Cypress.spec?.relative ?? '';
    if (!specName && !relative) {
        return true;
    }
    return specName === specFile || relative.endsWith(`/${specFile}`) || relative.endsWith(specFile);
};

export const registrarSuite = (code: string, fn: () => void): void => {
    const suite = findSuite(code);
    if (!specMatches(suite.spec)) {
        const atual = Cypress.spec?.relative || Cypress.spec?.name;
        throw new Error(`Código ${code} está mapeado para ${suite.spec}, mas o spec atual é ${atual}`);
    }

    describe(`[${suite.code}] ${suite.title}`, () => {
        beforeEach(() => {
            cy.allureSuite(suite.code);
        });

        try {
            activeSuite = suite.code;
            fn();
        } finally {
            activeSuite = '';
        }
    });
};

export const registrarCaso = (code: string, fn: () => void): void => {
    if (!activeSuite) {
        throw new Error(`Caso ${code} precisa estar dentro de registrarSuite`);
    }
    if (!code.startsWith(`${activeSuite}-`)) {
        throw new Error(`Caso ${code} não pertence à suíte ${activeSuite}`);
    }

    const testCase = findCase(code);
    const title = `[${testCase.code}] ${testCase.title}`;
    const run = () => {
        cy.allureSuite(suiteCodeFrom(testCase.code));
        if (testCase.severity) {
            cy.allureSeverity(testCase.severity);
        }
        fn();
    };

    if (testCase.skip) {
        it.skip(title, run);
        return;
    }

    it(title, run);
};
