import { Given, When, Then } from "@cucumber/cucumber";
import { page } from "./world";
import { expect } from "@playwright/test";
import { OrangeHrmLoginPage } from "../pages/OrangeHrmLoginPage.js";
import { OrangeHrmDashboardPage } from "../pages/OrangeHrmDashboardPage.js";
import { PIMPage } from "../pages/PIMPage.js";
import { takeScreenshot } from "../utils/utils.js";

let loginPage: OrangeHrmLoginPage;
let dashboardPage: OrangeHrmDashboardPage;
let pimPage: PIMPage;

Given('lanzo mi navegador y navego a la pagina de OrangeHRM', async () => { 
  expect(await page.title()).toBe('OrangeHRM');
  //await page.pause(); //Sirve para activar el Debugger en el browser y poder inspeccionar los locators
});

When('ingreso mi usuario {string} y mi contraseña {string}', async (string, string2) => {
  loginPage = new OrangeHrmLoginPage(page);
  await loginPage.insertarCredenciales(string, string2)
  //await takeScreenshot(page);
  await new Promise(resolve => setTimeout(resolve, 3000));
});

When('hago clic en el botón de login', async () => {
  await loginPage.clickLoginButton();
  await new Promise(resolve => setTimeout(resolve, 2000));
});

Given('me encuentro en el Dashboard', async () => {
  dashboardPage = new OrangeHrmDashboardPage(page);
  //await takeScreenshot(page);
  await new Promise(resolve => setTimeout(resolve, 3000));
  expect(dashboardPage.dashboard_title).toBeVisible();
});

When('hago clic en el módulo de PIM', async () => {
  dashboardPage.clickPIMModule();
  await new Promise(resolve => setTimeout(resolve, 2000));
});

When('hago clic en el botón de añadir empleado', async () => {
  pimPage = new PIMPage(page);
  await pimPage.clickAddEmployeeScreen();
  await new Promise(resolve => setTimeout(resolve, 2000)); 
});

When('ingreso mi nombre {string}', async (string) => {
  await pimPage.fillFirstNameTextbox(string);
});

When('ingreso mi segundo nombre {string}', async (string) => {
  await pimPage.fillMiddleNameTextbox(string);
});

When('ingreso mi apellido {string}', async (string) => {
  await pimPage.fillLastNameTextbox(string);
});

When('activo el boton de añadir detalles', async () => {
  await pimPage.clickDetailsToggle();
});

When('cargo mi foto de perfil', async () => {
  await pimPage.uploadUserImage('./resources/imageDemo.jpeg');
});

When('ingreso mi nickname {string}', async (string) => {
  await pimPage.fillUsernameTextbox(string);
});

When('hago clic en el boton de usuario activo', async () => {
  await pimPage.clickEnableUserCheckbox();
});

When('ingreso mi contraseña {string}', async (string) => {
  await pimPage.fillPasswordTextbox(string);
});

When('confirmo mi contraseña {string}', async (string) => {
  await pimPage.fillConfirmPasswordTextbox(string);
  //await page.pause();
});

When('hago clic en el boton de guardar', async () => {
  await pimPage.clickSaveButton();
});

Then('el empleado es registrado exitosamente con nombres {string} y apellido {string}', async (string, string2) => {
  const successMessage = await page.getByText('Success', { exact: true });
  await expect(successMessage).toBeVisible();
  await pimPage.clickEmployeeListScreen();
  await pimPage.searchEmployee(string, string2);
  await pimPage.clickSearchButton();
  await expect(page.getByText(string).first()).toBeVisible();
  await page.getByText(string).click();
  await new Promise(resolve => setTimeout(resolve, 2000));
  await takeScreenshot(page);
});
