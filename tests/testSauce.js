const { Builder, By } = require("selenium-webdriver");
const assert = require('assert');

describe('Google Search Test', function () {
    let driver;

    it('Berhasil Login dengan Kredensial Valid', async function () {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.get('https://www.saucedemo.com');

        let InputUsername = await driver.findElement(By.css('[data-test="username"]'))
        let InputPassword = await driver.findElement(By.xpath('//*[@data-test="password"]'))
        let buttonLogin = await driver.findElement(By.className('submit-button btn_action'))
        
        await InputUsername.sendKeys('standard_user')
        await InputPassword.sendKeys('secret_sauce')
        await buttonLogin.click()

        let title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs');
        
        await driver.quit();
    });

    it('Berhasil Mengurutkan Produk dari Z ke A', async function () {
        driver = await new Builder().forBrowser('chrome').build(); // Membuka sesi browser baru
        await driver.get('https://www.saucedemo.com');

        let InputUsername = await driver.findElement(By.css('[data-test="username"]'))
        let InputPassword = await driver.findElement(By.xpath('//*[@data-test="password"]'))
        let buttonLogin = await driver.findElement(By.className('submit-button btn_action'))
        
        await InputUsername.sendKeys('standard_user')
        await InputPassword.sendKeys('secret_sauce')
        await buttonLogin.click()

        let dropdownFilter = await driver.findElement(By.className('product_sort_container'))
        await dropdownFilter.click();
        
        let optionZA = await driver.findElement(By.css('option[value="za"]'))
        await optionZA.click();

        let title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs');
        
        await driver.quit();
    });
});