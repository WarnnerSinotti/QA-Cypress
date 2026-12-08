export type Severity = 'minor' | 'trivial' | 'normal' | 'critical' | 'blocker';

export interface TestCaseDefinition {
    code: string;
    title: string;
    severity?: Severity;
    skip?: boolean;
}

export interface TestSuiteDefinition {
    code: string;
    title: string;
    spec: string;
    cases: TestCaseDefinition[];
}

const assertCatalogOrder = (catalog: TestSuiteDefinition[]): void => {
    catalog.forEach((suite, index) => {
        const expectedSuite = `WEB-${String(index + 1).padStart(3, '0')}`;
        if (suite.code !== expectedSuite) {
            throw new Error(`Suíte fora de ordem: esperado ${expectedSuite}, encontrado ${suite.code}`);
        }

        suite.cases.forEach((testCase, caseIndex) => {
            const expectedCase = `${suite.code}-${String(caseIndex + 1).padStart(2, '0')}`;
            if (testCase.code !== expectedCase) {
                throw new Error(`Caso fora de ordem: esperado ${expectedCase}, encontrado ${testCase.code}`);
            }
        });
    });
};

export const testCatalog: TestSuiteDefinition[] = [
    {
        code: 'WEB-001',
        title: 'Validações no documento PDF',
        spec: '01.readPDF.cy.ts',
        cases: [
            { code: 'WEB-001-01', title: 'Validar quantidade de páginas', severity: 'blocker' },
            { code: 'WEB-001-02', title: 'Validar texto no corpo do PDF', severity: 'blocker' },
            { code: 'WEB-001-03', title: 'Validar assinatura do PDF', severity: 'blocker' },
        ],
    },
    {
        code: 'WEB-002',
        title: 'Acesso pela BASE_URL',
        spec: '02.visitUrl.cy.ts',
        cases: [{ code: 'WEB-002-01', title: 'Abrir a URL configurada ou o fallback', severity: 'blocker' }],
    },
    {
        code: 'WEB-003',
        title: 'Navegação na mesma aba',
        spec: '03.removeAttr.cy.ts',
        cases: [{ code: 'WEB-003-01', title: 'Remover target e abrir Elemental Selenium', severity: 'trivial' }],
    },
    {
        code: 'WEB-004',
        title: 'Add/Remove Elements',
        spec: '04.addRemoveElements.cy.ts',
        cases: [{ code: 'WEB-004-01', title: 'Adicionar e remover botões', severity: 'normal' }],
    },
    {
        code: 'WEB-005',
        title: 'Basic Auth',
        spec: '05.login.cy.ts',
        cases: [
            { code: 'WEB-005-01', title: 'Login com credenciais na URL' },
            { code: 'WEB-005-02', title: 'Login com header Authorization', severity: 'blocker' },
        ],
    },
    {
        code: 'WEB-006',
        title: 'Broken Images',
        spec: '06.brokenImage.cy.ts',
        cases: [
            { code: 'WEB-006-01', title: 'Imagem válida', severity: 'minor' },
            { code: 'WEB-006-02', title: 'Imagens quebradas', severity: 'minor' },
        ],
    },
    {
        code: 'WEB-007',
        title: 'Challenging DOM',
        spec: '07.challengingDom.cy.ts',
        cases: [
            { code: 'WEB-007-01', title: 'Cabeçalhos da tabela', severity: 'normal' },
            { code: 'WEB-007-02', title: 'Segunda coluna', severity: 'normal' },
            { code: 'WEB-007-03', title: 'Cores dos botões', severity: 'trivial' },
        ],
    },
    {
        code: 'WEB-008',
        title: 'Checkboxes',
        spec: '08.checkbox.cy.ts',
        cases: [{ code: 'WEB-008-01', title: 'Marcar e desmarcar checkboxes', severity: 'normal' }],
    },
    {
        code: 'WEB-009',
        title: 'Context Menu',
        spec: '09.contextMenu.cy.ts',
        cases: [{ code: 'WEB-009-01', title: 'Clique com o botão direito', severity: 'normal' }],
    },
    {
        code: 'WEB-010',
        title: 'Digest Auth',
        spec: '10.loginDigest.cy.ts',
        cases: [{ code: 'WEB-010-01', title: 'Login com autenticação digest', severity: 'critical', skip: true }],
    },
    {
        code: 'WEB-011',
        title: 'Disappearing Elements',
        spec: '11.disappearingElements.cy.ts',
        cases: [
            { code: 'WEB-011-01', title: 'Itens do menu', severity: 'normal' },
            { code: 'WEB-011-02', title: 'Navegação dos itens', severity: 'normal' },
        ],
    },
    {
        code: 'WEB-012',
        title: 'Drag and Drop',
        spec: '12.dragAndDrop.cy.ts',
        cases: [{ code: 'WEB-012-01', title: 'Trocar as colunas A e B', severity: 'critical' }],
    },
    {
        code: 'WEB-013',
        title: 'Dropdown',
        spec: '13.dropdown.cy.ts',
        cases: [{ code: 'WEB-013-01', title: 'Selecionar opções', severity: 'critical' }],
    },
    {
        code: 'WEB-014',
        title: 'Dynamic Content',
        spec: '14.dynamicContent.cy.ts',
        cases: [{ code: 'WEB-014-01', title: 'Conteúdo muda ao atualizar', severity: 'normal' }],
    },
    {
        code: 'WEB-015',
        title: 'Dynamic Controls',
        spec: '15.dynamicControls.cy.ts',
        cases: [
            { code: 'WEB-015-01', title: 'Textos da página', severity: 'normal' },
            { code: 'WEB-015-02', title: 'Remover checkbox', severity: 'normal' },
            { code: 'WEB-015-03', title: 'Habilitar input', severity: 'normal' },
        ],
    },
    {
        code: 'WEB-016',
        title: 'Dynamic Loading',
        spec: '16.dynamicLoading.cy.ts',
        cases: [
            { code: 'WEB-016-01', title: 'Elemento oculto na página', severity: 'normal' },
            { code: 'WEB-016-02', title: 'Elemento renderizado depois', severity: 'normal' },
        ],
    },
    {
        code: 'WEB-017',
        title: 'Entry Ad',
        spec: '17.entryAd.cy.ts',
        cases: [{ code: 'WEB-017-01', title: 'Modal de entrada', severity: 'normal' }],
    },
    {
        code: 'WEB-018',
        title: 'Exit Intent',
        spec: '18.exitIntent.cy.ts',
        cases: [{ code: 'WEB-018-01', title: 'Modal ao sair com o mouse', severity: 'normal' }],
    },
    {
        code: 'WEB-019',
        title: 'File Download',
        spec: '19.fileDownload.cy.ts',
        cases: [{ code: 'WEB-019-01', title: 'Baixar o primeiro arquivo', severity: 'critical' }],
    },
    {
        code: 'WEB-020',
        title: 'File Upload',
        spec: '20.fileUpload.cy.ts',
        cases: [
            { code: 'WEB-020-01', title: 'Upload de documento', severity: 'critical' },
            { code: 'WEB-020-02', title: 'Upload por drag and drop', severity: 'critical', skip: true },
            { code: 'WEB-020-03', title: 'Upload sem arquivo retorna erro 500', severity: 'critical' },
        ],
    },
    {
        code: 'WEB-021',
        title: 'Floating Menu',
        spec: '21.floatingMenu.cy.ts',
        cases: [{ code: 'WEB-021-01', title: 'Menu fixo após o scroll', severity: 'normal' }],
    },
    {
        code: 'WEB-022',
        title: 'Forgot Password',
        spec: '22.retryPassword.cy.ts',
        cases: [{ code: 'WEB-022-01', title: 'Recuperação de senha', severity: 'normal' }],
    },
    {
        code: 'WEB-023',
        title: 'Form Authentication',
        spec: '23.login.cy.ts',
        cases: [
            { code: 'WEB-023-01', title: 'Usuário inválido', severity: 'blocker' },
            { code: 'WEB-023-02', title: 'Senha inválida', severity: 'blocker' },
            { code: 'WEB-023-03', title: 'Login válido', severity: 'blocker' },
            { code: 'WEB-023-04', title: 'Logout', severity: 'blocker' },
        ],
    },
    {
        code: 'WEB-024',
        title: 'Frames',
        spec: '24.frames.cy.ts',
        cases: [
            { code: 'WEB-024-01', title: 'Nested frames', severity: 'minor' },
            { code: 'WEB-024-02', title: 'iFrame', severity: 'minor' },
        ],
    },
    {
        code: 'WEB-025',
        title: 'Geolocation',
        spec: '25.geolocation.cy.ts',
        cases: [{ code: 'WEB-025-01', title: 'Coordenadas simuladas', severity: 'normal' }],
    },
    {
        code: 'WEB-026',
        title: 'Horizontal Slider',
        spec: '26.horizontalSlider.cy.ts',
        cases: [{ code: 'WEB-026-01', title: 'Mover o slider', severity: 'normal' }],
    },
    {
        code: 'WEB-027',
        title: 'Hovers',
        spec: '27.hover.cy.ts',
        cases: [
            { code: 'WEB-027-01', title: 'Nomes ao passar o mouse', severity: 'critical' },
            { code: 'WEB-027-02', title: 'Abrir perfil', severity: 'critical' },
        ],
    },
    {
        code: 'WEB-028',
        title: 'Infinite Scroll',
        spec: '28.scroll.cy.ts',
        cases: [{ code: 'WEB-028-01', title: 'Carregar blocos no scroll', severity: 'critical' }],
    },
    {
        code: 'WEB-029',
        title: 'JQuery UI Menu',
        spec: '29.jqueryui.cy.ts',
        cases: [{ code: 'WEB-029-01', title: 'Baixar PDF pelo menu', severity: 'critical' }],
    },
    {
        code: 'WEB-030',
        title: 'JavaScript Alerts',
        spec: '30.alert.cy.ts',
        cases: [
            { code: 'WEB-030-01', title: 'Alert', severity: 'critical' },
            { code: 'WEB-030-02', title: 'Confirm', severity: 'critical' },
            { code: 'WEB-030-03', title: 'Prompt', severity: 'critical' },
        ],
    },
    {
        code: 'WEB-031',
        title: 'Key Presses',
        spec: '31.keyPresses.cy.ts',
        cases: [{ code: 'WEB-031-01', title: 'Última tecla digitada', severity: 'critical' }],
    },
    {
        code: 'WEB-032',
        title: 'Windows',
        spec: '32.newWindows.cy.ts',
        cases: [{ code: 'WEB-032-01', title: 'Abrir nova janela na mesma aba', severity: 'critical' }],
    },
];

assertCatalogOrder(testCatalog);

export const findSuite = (code: string): TestSuiteDefinition => {
    const suite = testCatalog.find((item) => item.code === code);
    if (!suite) {
        throw new Error(`Código de suíte não mapeado: ${code}. Atualize cypress/support/catalog/testCatalog.ts`);
    }
    return suite;
};

export const findCase = (code: string): TestCaseDefinition => {
    const testCase = testCatalog.flatMap((suite) => suite.cases).find((item) => item.code === code);
    if (!testCase) {
        throw new Error(`Código de caso não mapeado: ${code}. Atualize cypress/support/catalog/testCatalog.ts`);
    }
    return testCase;
};
