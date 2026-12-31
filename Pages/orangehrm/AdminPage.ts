import { Page, Locator } from '@playwright/test';

export class AdminPage {
  readonly page: Page;
  readonly recordsCount: Locator;
  readonly addButton: Locator;

  constructor(page: Page) {
    this.page = page;
 this.recordsCount = page.getByText(/Records? Found/);
 
 // this.addButton = page.getByRole('button', { name: 'Add', exact: true });  
   this.addButton = page.getByRole('button', { name: 'Add' });  
}

  async getRecordsCount(): Promise<number> {
    await this.recordsCount.waitFor();
    const text = await this.recordsCount.innerText();

    const match = text.match(/\((\d+)\)/);
    return match ? Number(match[1]) : 0;
  }

  async clickAdd() {
    await this.addButton.click();
  }
}
