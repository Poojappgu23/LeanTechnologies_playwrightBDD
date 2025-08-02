import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import {expect} from "@playwright/test";
import { CheckoutPage } from '../pages/CheckoutPage';

let checkoutpage : CheckoutPage;


When('the user adds to the cart', async function () {
    const addToCartButton = this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    await addToCartButton.waitFor({ state: 'visible', timeout: 10000 });
    await addToCartButton.click();

    const cartLink = this.page.locator('[data-test="shopping-cart-link"]');
    await cartLink.waitFor({ state: 'visible' });
    await cartLink.click();
});

When(`the user proceeds to checkout`, async function() {
   await this.page.locator('[data-test="checkout"]').click();

});

When(`the user fills the checkout form with {string}, {string}, {string}`, async function(firstName: string, lastName: string, postalCode: string) {
  checkoutpage = new CheckoutPage(this.page); 
  await checkoutpage.formfilling(firstName,lastName,postalCode);

});

Then(`the user should see the confirmation {string}`, async function(message: string) {
  await this.page.locator('[data-test="finish"]').click();

  const messageread = await this.page.locator('[data-test="complete-header"]').textContent();

  expect(messageread).toContain(message);  
    
});