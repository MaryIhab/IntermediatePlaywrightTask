import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly firstItem: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstItem = page.locator('.inventory_item').first();
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async getFirstItemPrice(): Promise<number> {
    const priceText = (await this.firstItem.locator('.inventory_item_price').innerText());

    return Number(priceText.replace('$', ''));
  }

  async addFirstItemToCart() {
    await this.firstItem.locator('button').click();
    await this.page.waitForTimeout(3000); 
 
  }

  async goToCart() {
    await this.cartLink.click();
  }
}
