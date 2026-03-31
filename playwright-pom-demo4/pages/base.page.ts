import { expect, type Locator, type Page } from "@playwright/test";

export class BasePage {
    //1. Properties
    protected readonly page: Page;
    //2. constructor
    constructor(page: Page) {
        this.page = page;
    }
    //3. methods
    async goto(path: string) {
        await this.page.goto(path); // uses baseURL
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