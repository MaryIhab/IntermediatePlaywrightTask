import { Page, Locator } from '@playwright/test';

export class ManagerPage {
  readonly page: Page;
  readonly managerLoginButton: Locator;
  readonly addCustomerButton: Locator;
  readonly openAccountTab: Locator;
  readonly customersButton: Locator;

  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postCode: Locator;

  readonly customer: Locator;
  readonly currency: Locator;
  readonly submitButton: Locator;

  readonly search: Locator;
  readonly customerRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.managerLoginButton = page.getByRole('button', { name: 'Bank Manager Login' });
    this.addCustomerButton = page.locator('button[ng-click="addCust()"]');
    this.openAccountTab = page.locator('button[ng-click="openAccount()"]');
    this.customersButton = page.locator('button[ng-click="showCust()"]');
    
    this.firstName = page.locator('input[ng-model="fName"]');
    this.lastName = page.locator('input[ng-model="lName"]');
    this.postCode = page.locator('input[ng-model="postCd"]');
    
    this.customer = page.locator('#userSelect');
    this.currency = page.locator('#currency');
    this.submitButton = page.locator('form button[type="submit"]');
    
    this.search = page.locator('input[ng-model="searchCustomer"]');
    this.customerRows = page.locator('table tbody tr');
  }

  async goto() {
    await this.page.goto('https://www.way2automation.com/protractor-angularjs-practice-website.html');
  }


  async login() {
    await this.managerLoginButton.click();
  }


  private async submitAndGetAlertText(): Promise<string> {
    let alertText = '';
    this.page.once('dialog', async (dialog) => {
      alertText = dialog.message();
      await new Promise((resolve) => setTimeout(resolve, 3000));
      await dialog.accept();
    });
    await this.page.waitForTimeout(3000); 
    await this.submitButton.click();
    return alertText;
  }

  async addCustomer(firstName: string, lastName: string, postCode: string): Promise<string> {
    await this.addCustomerButton.click();
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postCode.fill(postCode);
    return this.submitAndGetAlertText();
  }

  async openAccount(customerFullName: string, currency: string): Promise<string> {
    await this.openAccountTab.click();
    await this.customer.selectOption({ label: customerFullName });
    await this.currency.selectOption({ label: currency });
    return this.submitAndGetAlertText();
  }

  async searchCustomer(text: string) {
    await this.customersButton.click();
    await this.search.fill(text);
  }

  getAccountNumberCell(): Locator {
    return this.customerRows.first().locator('td').nth(3);
  }

  async deleteFirstCustomerInTable() {
    await this.customerRows.first().getByRole('button', { name: 'Delete' }).click();
  }
}
