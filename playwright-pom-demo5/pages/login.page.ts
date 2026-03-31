import { type Page } from "@playwright/test";
import { BasePage } from "./base.page";
import { FlashComponent } from "../components/flash.component";

export class LoginPage extends BasePage {
    readonly flash: FlashComponent;

    constructor(page: Page) {
        super(page);
        this.flash = new FlashComponent(page);
    }

    async launch() {
        await this.goto("/login");
        await this.expectUrl(/\/login$/);
    }

    async login(username: string, password: string) {
        await this.healFill("Username", username, [
            () => this.page.getByLabel("Username"),
            () => this.page.locator("#username"),
        ]);

        await this.healFill("Password", password, [
            () => this.page.getByLabel("Password"),
            () => this.page.locator("#password"),
        ]);
        await this.healClick("Login button", [
            () => this.page.getByRole("button", { name: "Login" }),
            () => this.page.locator("button[type='submit']"),
        ]);
    }
}
