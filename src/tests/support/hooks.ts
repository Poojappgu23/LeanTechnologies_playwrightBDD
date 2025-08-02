import { Before, After } from "@cucumber/cucumber";
import { Browser, chromium } from "@playwright/test";
import { CustomWorld } from "./world";

let browser: Browser;

Before(async function (this: CustomWorld) {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  this.page = await context.newPage(); // this.page will be available in steps
});

After(async function (this: CustomWorld) {
  await this.page?.close();
  await browser?.close();
});