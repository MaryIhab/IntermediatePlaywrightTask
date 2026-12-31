import { test, expect } from '@playwright/test';
import jsondata from '../TestData/bank.json';
import { ManagerPage } from '../Pages/bank/ManagerPage';

test('Task 208' , async ({ page }) => {
    test.setTimeout(60000); 

    const managerPage = new ManagerPage(page);
    await managerPage.goto();
    await managerPage.login();
    await page.waitForTimeout(3000);

    const addMessage = await managerPage.addCustomer(jsondata.firstName, jsondata.lastName, jsondata.postCode);
    expect(addMessage).toContain('Customer added successfully');

    await managerPage.searchCustomer(jsondata.firstName);
    await expect(managerPage.customerRows).toHaveCount(1);
    await expect(managerPage.customerRows.first()).toContainText(jsondata.lastName);
    await page.waitForTimeout(3000);

    const accountMessage = await managerPage.openAccount(jsondata.firstName + ' ' + jsondata.lastName, jsondata.currency);
    expect(accountMessage).toContain('Account created successfully');

    await managerPage.searchCustomer(jsondata.firstName);
    await expect(managerPage.getAccountNumberCell()).not.toBeEmpty();
    await page.waitForTimeout(3000);

    await managerPage.deleteFirstCustomerInTable();
    await expect(managerPage.customerRows).toHaveCount(0);
    await page.waitForTimeout(3000);

})