"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cucumber_1 = require("@cucumber/cucumber");
const pageFixture_1 = require("../support/pageFixture");
const LoginPage_1 = require("../pages/LoginPage");
const test_1 = require("@playwright/test");
let browser;
let page;
let loginPage;
(0, cucumber_1.Given)('A web browser is at the saucelabs login page', async function () {
    const page = await pageFixture_1.pageFixture.page;
    await page.goto('https://www.saucedemo.com/');
    loginPage = new LoginPage_1.LoginPage(page); // instantiate your page object
});
(0, cucumber_1.When)('A user enters the username {string}, the password {string}, and clicks on the login button', async function (username, password) {
    //await page.fill('input[data-test="username"]', username);
    //await page.fill('input[data-test="password"]', password);
    //await page.click('input[data-test="login-button"]');
    await loginPage.login(username, password);
});
(0, cucumber_1.Then)('the url will contains the inventory subdirectory', async function () {
    const url = pageFixture_1.pageFixture.page.url();
    await (0, test_1.expect)(pageFixture_1.pageFixture.page).toHaveURL('https://www.saucedemo.com/inventory.html');
});
