// Parte 1:
function validarEmail(email) {
    const regex = /\S+@\S+\.\S+/;
    return regex.test(email);
}

// Parte 2:
describe(' Testes Unitários - Validação de Cadastro', () => {
    test('Deve aceitar um e-mail estruturado corretamente', () => {
        expect(validarEmail("aluna@faculdade.com")).toBe(true);
    });

    test('Deve recusar um e-mail sem o caractere @', () => {
        expect(validarEmail("alunafaculdade.com")).toBe(false);
    });
});

const { Builder } = require('selenium-webdriver');

describe(' Testes E2E - Fluxo da Jornada do Usuário', () => {
    let driver;

    // Parte 3:
    beforeAll(async () => {
        const chrome = require('selenium-webdriver/chrome');
        let options = new chrome.Options();
        options.addArguments('--headless', '--no-sandbox', '--disable-dev-shm-usage');

        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();
    }, 30000);

    afterAll(async () => {
        if (driver) {
            await driver.quit();
        }
    }, 30000);

    test('Deve conectar à página inicial e ler o título com sucesso', async () => {
        await driver.get('https://www.google.com');
        const title = await driver.getTitle();
        expect(title).toContain('Google');
    }, 30000);
});