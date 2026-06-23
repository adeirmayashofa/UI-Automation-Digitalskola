const { Builder, By } = require("selenium-webdriver");
const assert = require('assert');

describe('Google Search Test', function () {
    let driver;

    beforeEach(async function () {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.get('https://www.saucedemo.com');

        let InputUsername = await driver.findElement(By.css('[data-test="username"]'));
        let InputPassword = await driver.findElement(By.xpath('//*[@data-test="password"]'));
        let buttonLogin = await driver.findElement(By.className('submit-button btn_action'));
        
        await InputUsername.sendKeys('standard_user');
        await InputPassword.sendKeys('secret_sauce');
        await buttonLogin.click();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it('Berhasil Login dengan Kredensial Valid', async function () {
        let title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs');
    });

    it('Berhasil Mengurutkan Produk dari Z ke A', async function () {
        let dropdownFilter = await driver.findElement(By.className('product_sort_container'));
        await dropdownFilter.click();
        
        let optionZA = await driver.findElement(By.css('option[value="za"]'));
        await optionZA.click();

        let title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs');
    });
});