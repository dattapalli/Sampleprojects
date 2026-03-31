import { expect, type Locator, type Page } from "@playwright/test";

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string) {
    await this.page.goto(url);
  }

  async expectUrl(regex: RegExp) {
    await expect(this.page).toHaveURL(regex);
  }

  async fill(locator: Locator, value: string, name = "field") {
    await expect(locator, `${name} should be visible`).toBeVisible();
    await locator.fill(value);
  }

  async click(locator: Locator, name = "element") {
    await expect(locator, `${name} should be visible`).toBeVisible();
    await locator.click();
  }
}