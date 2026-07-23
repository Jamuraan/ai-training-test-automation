import { urls } from "@configuration/env-vars";
import { Page } from "@playwright/test";

import { LoginDomHandler } from "../dom-handlers/login-dom-handler";

export class LoginInvoker {
	constructor(
		private readonly _page: Page,
		private readonly _loginDomHandler: LoginDomHandler
	) {}

	async navigateToSauceDemo(): Promise<void> {
		await this._page.goto(urls.BASE_URL + "/inventory.html");
	}

	async login(username: string, password: string = "secret_sauce"): Promise<void> {
		await this.navigateToSauceDemo();
		await this._loginDomHandler.inputUsername.fill(username);
		await this._loginDomHandler.inputPassword.fill(password);
		await this._loginDomHandler.btnLogin.click();
	}
}
