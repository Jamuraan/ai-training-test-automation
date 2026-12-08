import { LoginDomHandler } from "@hello-world-ui/dom-handlers/login-dom-handler";

export class LoginInvoker {
	constructor(private readonly _loginDomHandler: LoginDomHandler) {}

	navigateToSauceDemo(): void {
		cy.visit("/inventory.html", { failOnStatusCode: false });
	}

	login(username: string, password: string = "secret_sauce"): void {
		this.navigateToSauceDemo();
		this._loginDomHandler.inputUsername.type(username);
		this._loginDomHandler.inputPassword.type(password, { log: false });
		this._loginDomHandler.btnLogin.click();
	}
}
