import { Page, Locator } from '@playwright/test';


export class CheckoutPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly zipCode: Locator;
  readonly continueButton: Locator;

  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;

  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.zipCode = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');

    this.itemTotal = page.locator('.summary_subtotal_label');
    this.tax = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');
    this.finishButton = page.locator('#finish');
    
    this.completeHeader = page.locator('.complete-header');
  }

  async fillInformation(firstName: string, lastName: string, zipCode: string) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.zipCode.fill(zipCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  private async readPrice(label: Locator): Promise<number> {
    const text = (await label.innerText());
    return Number(text.split('$')[1]);
  }

  async getItemTotal() {
    return this.readPrice(this.itemTotal);
  }

  async getTax() {
    return this.readPrice(this.tax);
  }

  async getTotal() {
    return this.readPrice(this.total);
  }

  async clickFinish() {
    await this.finishButton.click();
  }
}
