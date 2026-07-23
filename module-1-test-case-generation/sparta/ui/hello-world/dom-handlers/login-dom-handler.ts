import { Page, Locator } from "@playwright/test";

export class LoginDomHandler {
	readonly inputUsername: Locator;
	readonly inputPassword: Locator;
	readonly btnLogin: Locator;
	readonly titleStartPage: Locator;
	readonly errorContainer: Locator;

	constructor(private readonly _page: Page) {
		this.inputUsername = this._page.locator('[data-test="username"]');
		this.inputPassword = this._page.locator('[data-test="password"]');
		this.btnLogin = this._page.locator('[data-test="login-button"]');
		this.titleStartPage = this._page.locator(".app_logo");
		this.errorContainer = this._page.locator('[data-test="error"]');
	}
}
