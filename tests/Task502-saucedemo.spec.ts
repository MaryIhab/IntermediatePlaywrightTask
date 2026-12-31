import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/saucedemo/LoginPage';
import jsondata from '../TestData/saucedemo.json'
import { InventoryPage } from '../Pages/saucedemo/InventoryPage';
import { CartPage } from '../Pages/saucedemo/CartPage';
import { CheckoutPage } from '../Pages/saucedemo/CheckoutPage';


test('Task 502 ', async ({ page }) =>{

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(jsondata.username, jsondata.password);

    const inventoryPage = new InventoryPage(page);
    const firstItemPrice = await inventoryPage.getFirstItemPrice();
   // console.log('First item price: ' + firstItemPrice);

    await inventoryPage.addFirstItemToCart();
    await inventoryPage.goToCart();

    const cartPage = new CartPage(page);
    await cartPage.checkout();

    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillInformation(jsondata.firstName, jsondata.lastName, jsondata.zipCode);
    await page.waitForTimeout(3000); 
    await checkoutPage.clickContinue();

    const itemTotal = await checkoutPage.getItemTotal();
    expect(itemTotal).toBe(firstItemPrice);

    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();

    expect(total).toBeCloseTo(firstItemPrice + tax, 2);

    await checkoutPage.clickFinish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});