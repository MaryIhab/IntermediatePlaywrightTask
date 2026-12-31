import { Page, Locator } from '@playwright/test';

export class CustomerPage {
  readonly page: Page;
  readonly CustomerLoginButton: Locator;
 
  readonly SelectCustomer: Locator;
  readonly LoginButton: Locator;
 
  readonly AccountNumber: Locator;
  readonly DepositButton: Locator;
  readonly Amount: Locator;
  readonly Submit:Locator;
  
  readonly Balance: Locator;
  readonly Withdrawal: Locator;
  readonly Transactions: Locator;
  readonly TransactionRows: Locator;


  constructor(page: Page) {
    this.page = page;
    this.CustomerLoginButton = page.getByRole('button', { name: 'Customer Login' });
    this.SelectCustomer = page.locator('#userSelect');
    this.LoginButton = page.getByRole('button', { name: 'Login' });
    this.AccountNumber = page.locator('#accountSelect');
    this.DepositButton = page.locator('button[ng-click="deposit()"]');
    this.Amount = page.getByPlaceholder('amount');
    this.Submit = page.locator('button[type="submit"]');
    this.Balance = page.locator('.center strong').nth(1);
    this.Withdrawal = page.locator('button[ng-click="withdrawl()"]');
    this.Transactions = page.locator('button[ng-click="transactions()"]');
    this.TransactionRows = page.locator('table tbody tr');
  }

    async goto() {
    await this.page.goto('https://www.way2automation.com/protractor-angularjs-practice-website.html');
  }

   async login() {
    await this.CustomerLoginButton.click();
    await this.SelectCustomer.selectOption({ index: 1 }); 
    await this.page.waitForTimeout(3000); 
    await this.LoginButton.click();

  }

  async SelectUser(dropdown: Locator) {
    await dropdown.click();
    await this.SelectCustomer.selectOption({ index: 1 }); 
    await this.page.waitForTimeout(3000); 

  }

  async chooseAccount(accountNumber: string) {
  await this.AccountNumber.selectOption({ label: accountNumber });
}

  async deposit(amount: string) {
    await this.DepositButton.click();
    await this.Amount.fill(amount);
    await this.page.waitForTimeout(3000); 
    await this.Submit.click();
  }

  async withdraw(amount: string) {
  await this.Withdrawal.click();
  await this.page.getByText('Amount to be Withdrawn').waitFor();
  await this.Amount.fill(amount);
  await this.page.waitForTimeout(3000); 
  await this.Submit.click();
}


  async openTransactions() {
 await this.Transactions.click();
    }

}