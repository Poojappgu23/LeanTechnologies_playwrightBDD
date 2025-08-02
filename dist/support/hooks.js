"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cucumber_1 = require("@cucumber/cucumber");
const playwright_1 = require("playwright");
const pageFixture_1 = require("./pageFixture");
let browser;
(0, cucumber_1.Before)(async function () {
    browser = await playwright_1.chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    this.page = page;
    pageFixture_1.pageFixture.page = page;
});
(0, cucumber_1.After)(async function () {
    await this.page?.close();
    await browser?.close();
});
