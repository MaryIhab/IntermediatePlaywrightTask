import { Page, Locator } from '@playwright/test';

export class AddUserPage {
  readonly page: Page;
  readonly userRole: Locator;
  readonly status: Locator;
  readonly employeeName: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.userRole = page.locator('.oxd-select-text').nth(0);
    this.status = page.locator('.oxd-select-text').nth(1);
    this.employeeName = page.getByPlaceholder('Type for hints...');
    this.username = page.locator('.oxd-input-group', { hasText: 'Username' }).locator('input');
    this.password = page.locator('input[type="password"]').nth(0);
    this.confirmPassword = page.locator('input[type="password"]').nth(1);
    this.saveButton = page.getByRole('button', { name: 'Save' });
  }

  async selectFirstOption(dropdown: Locator) {
    await dropdown.click();
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
  }

  async selectEmployee(name: string) {
    await this.employeeName.fill(name);
    await this.page.locator('.oxd-autocomplete-option', { hasText: name }).first().waitFor();
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
  }

  async fillForm(employeeName: string, username: string, password: string) {
    await this.selectFirstOption(this.userRole);
    await this.selectEmployee(employeeName);
    await this.selectFirstOption(this.status);
    await this.username.fill(username);
    await this.password.fill(password);
    await this.confirmPassword.fill(password);
  }

  async save() {
    await this.saveButton.click();
    
  }
}
