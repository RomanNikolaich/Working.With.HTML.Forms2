import puppeteer from 'puppeteer';

describe('Page 1', () => {
    let browser;
    let page;

    beforeAll(async () => {
        browser = await puppeteer.launch({
            headless: false,
            slowMo: 100
        });

        page = await browser.newPage();
    });

    afterAll(async () => {
        await browser.close();
    });

    test('testing selector .goods', async () => {
        await page.goto('http://localhost:7080/');
        await page.waitForSelector('.goods');
    }, 10000);

    test('testing form true', async () => {
        await page.goto('http://localhost:7080/');

        const btn = await page.$('.title-add');
        await btn.click();
        await page.waitForSelector('.load-goods');
        const form = await page.$('.load-goods');
        const inputName = await form.$('.input-name');
        const inputPrice = await form.$('.input-price');
        await inputName.type('Хлеб Юбилейный');
        await inputPrice.type('50,50');
        await form.waitForSelector('.error-no-value');
        const btnCancel = await form.$('.btn__cancel');
        await btnCancel.click();
    }, 30000);

    test('testing form false', async () => {
        await page.goto('http://localhost:7080/');

        const btn = await page.$('.title-add');
        await btn.click();
        await page.waitForSelector('.load-goods');
        const form = await page.$('.load-goods');
        const inputName = await form.$('.input-name');
        const inputPrice = await form.$('.input-price');
        await inputName.type('Молоко деревенское');
        await inputPrice.type('50.50');
        const btnSave = await form.$('.btn__save');
        await btnSave.click();

        await btn.click();
        await inputName.type('Масло');
        await inputPrice.type('100');
        await btnSave.click();

    }, 50000);

    test('testing is goods', async () => {
        await page.waitForSelector('.srt-goods');
    }, 50000);

    test('testing correct goods', async () => {
        await page.waitForSelector('.srt-goods');
        const str = await page.$('.srt-goods');
        const btnCorrect = await str.$('.correct');
        await btnCorrect.click();
        const form = await page.$('.correct-goods');
        const inputName = await form.$('.input-name');
        const inputPrice = await form.$('.input-price');
        await inputName.click({ clickCount: 3 });
        await page.keyboard.press('Backspace');
        await inputPrice.click({ clickCount: 3 });
        await page.keyboard.press('Backspace');
        await inputName.type('Молоко деревенское топленное');
        await inputPrice.type('70.50');
        const btnSave = await form.$('.btn__save');
        await btnSave.click();
    }, 50000);

    test('testing delete goods', async () => {
        await page.waitForSelector('.srt-goods');
        const str = await page.$('.srt-goods');

        const text = await str.$eval('.name', el => el.textContent);
        expect(text).toBe('Молоко деревенское топленное');

        const price = await str.$eval('.price', el => el.textContent);
        expect(price).toBe('70.50');

        const btnDel = await str.$('.del');
        await btnDel.click();
        await page.waitForSelector('.del-window');
        const fonDel = await page.$('.del-window');
        const btnDelGoods = await fonDel.$('.del-goods');
        await btnDelGoods.click();
    }, 60000);

    test('testing not delete goods', async () => {
        await page.waitForSelector('.srt-goods');
        const str = await page.$('.srt-goods');

        const text = await str.$eval('.name', el => el.textContent);
        expect(text).toBe('Масло');

        const price = await str.$eval('.price', el => el.textContent);
        expect(price).toBe('100');

        const btnDel = await str.$('.del');
        await btnDel.click();
        await page.waitForSelector('.del-window');
        const fonDel = await page.$('.del-window');
        const btnCancel = await fonDel.$('.cancel-goods');
        await btnCancel.click();
        await page.waitForSelector('.srt-goods');
    }, 60000);

});
