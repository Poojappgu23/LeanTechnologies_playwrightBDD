import { Page } from 'playwright';
import { When } from '@cucumber/cucumber';

export class CheckoutPage {
  constructor(private page: Page) {}



 async formfilling(firstName: string, lastName: string, postalCode: string) {
 await this.page.locator('[data-test="firstName"]').click();
  await this.page.locator('[data-test="firstName"]').fill(firstName);
  await this.page.locator('[data-test="lastName"]').dblclick();
  await this.page.locator('[data-test="lastName"]').fill(lastName);
  await this.page.locator('[data-test="postalCode"]').click();
  await this.page.locator('[data-test="postalCode"]').fill(postalCode);
  await this.page.locator('[data-test="continue"]').click();

 }

  
}