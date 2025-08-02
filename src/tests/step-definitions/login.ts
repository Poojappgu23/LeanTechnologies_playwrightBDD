import {
    Given,
    When,
    Then,
  } from "@cucumber/cucumber";


   import { LoginPage } from '../pages/LoginPage';
  import {expect, Browser, chromium, Page} from "@playwright/test";

 
  let browser: Browser;
  let page: Page;
  let loginPage: LoginPage;

Given('A web browser is at the saucelabs login page', async function (this: { page: Page }) {
 // console.log('>>> this.page is set:', !!this.page);
  await this.page.goto('https://www.saucedemo.com/');
  loginPage = new LoginPage(this.page); // instantiate your page object
});

  When('A user enters the username {string}, the password {string}, and clicks on the login button', async function (username: string, password: string) {
    await loginPage.login(username,password);
  }); 

  Then('the url will contains the inventory subdirectory', async function (this: { page: Page }) {
    const url = this.page!.url();
     await expect(this.page!).toHaveURL('https://www.saucedemo.com/inventory.html');
   
  });

 