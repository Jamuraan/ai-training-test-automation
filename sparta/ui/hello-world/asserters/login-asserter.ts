import { Page, expect } from "@playwright/test";

import { LoginDomHandler } from "../dom-handlers/login-dom-handler";

export class LoginAsserter {
	constructor(
		private readonly _page: Page,
		private readonly _loginDomHandler: LoginDomHandler
	) {}

	async expectToBeLoggedIn(): Promise<void> {
		await expect(this._loginDomHandler.titleStartPage).toBeVisible();
		await expect(this._page).toHaveURL(/.*inventory.html/);
	}

	async expectErrorMessage(message: string): Promise<void> {
		await expect(this._loginDomHandler.errorContainer).toBeVisible();
		await expect(this._loginDomHandler.errorContainer).toContainText(message);
	}
}
