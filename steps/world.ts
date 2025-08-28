import { After, Before, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, chromium, Page } from '@playwright/test';

let page: Page;
let browser: Browser;

setDefaultTimeout(10000000); //60 segundos = 60000 (el limite de lo que puede durar la sesion completa)

Before(async () => {
    try {
        browser = await chromium.launch({ 
            headless: false
        }); //cambiar a true para ejecución sin browser
        const context = await browser.newContext();
        page = await context.newPage(); 
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'); //cambiar por la URL de la página a probar
        console.log(`Titulo del sitio capturado: ${await page.title()}`);
    } catch (error) {
        console.error(`Falló la navegación al sitio, debido a ${error}`)
        throw new Error(`Falló la navegación al sitio, debido a ${error}`)
    }
    return page;
});

After(async function(Scenario) {
    if (Scenario.result.status === Status.FAILED) {
        await this.attach(await page.screenshot({ path: `./screenshots/${Scenario.pickle.name}.png`, fullPage: true }), "image/png");
    }
    await browser.close(); //cerrar el browser al finalizar la prueba
});

export { page, browser };