import { test } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { SecurePage } from "../pages/secure.page";
import { loadJsonWithEnv } from "../utils/data.loader";

type LoginData = {
    loginTests: Array<{
        title: string;
        tags: string[];
        username: string;
        password: string;
        expected: { type: "success" | "error"; contains: string };
    }>;
};
const data = loadJsonWithEnv<LoginData>("data/login.testdata.json");
test.describe("CaseStudy-5: DDT JSON + Tags + Auto-heal + Evidence", () => {
    for (const tc of data.loginTests) {
        const testName = `${tc.tags.join(" ")} ${tc.title}`;
        test(testName, async ({ page }) => {
            const lp = new LoginPage(page);
            const sp = new SecurePage(page);
            await lp.launch();
            await lp.login(tc.username, tc.password);
            if (tc.expected.type === "success") {
                await sp.verifyLoginSuccess();
            } else {
                await lp.flash.expectContains(tc.expected.contains);
            }
        });
    }
});