import { test, expect } from '@playwright/test';
import jsondata from '../TestData/bank.json';
import { CustomerPage } from '../Pages/bank/CustomerPage';

test('Task 207', async ({ page }) => {

  const customerPage = new CustomerPage(page);
  await customerPage.goto();

  await customerPage.login();

  await customerPage.chooseAccount(jsondata.accountNumber);

  await customerPage.deposit(jsondata.depositAmount);
  await expect(customerPage.Balance).toHaveText('1000');

    await page.waitForTimeout(3000);
  await customerPage.withdraw(jsondata.withdrawAmount);
  await expect(customerPage.Balance).toHaveText('900');

    await page.waitForTimeout(3000);
  await customerPage.openTransactions();
  await expect(customerPage.TransactionRows).toHaveCount(2);
});