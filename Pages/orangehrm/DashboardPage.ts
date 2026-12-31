import { Page, Locator } from '@playwright/test';

export class DashboardPage {
 
  readonly page: Page;
  readonly loggedInUserName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loggedInUserName = page.locator('.oxd-userdropdown-name');
  }

  async getFirstName(): Promise<string> {
    await this.loggedInUserName.waitFor();
    const fullName = await this.loggedInUserName.innerText();

    return fullName.trim().split(' ')[0];
  }

  async openMenu(menuName: string) {
    await this.page.locator('.oxd-main-menu-item', { hasText: menuName }).click();
  }
}
