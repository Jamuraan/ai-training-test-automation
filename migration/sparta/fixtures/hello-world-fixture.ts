import { Role } from "@auth/test-user-provider";
import { HelloWorldAsserterFactory } from "@fixtures/hello-world-asserter-factory";
import { HelloWorldDomHandlerFactory } from "@fixtures/hello-world-dom-handler-factory";
import { HelloWorldInvokerFactory } from "@fixtures/hello-world-invoker-factory";

import { startSession } from "./auth-session";

// Cypress kent geen Playwright-fixtures. De facade wordt één keer opgebouwd; DomHandlers hebben geen
// state (elke getter doet een nieuwe cy.get), dus dezelfde objecten zijn veilig te hergebruiken tussen tests.
const domHandlerFactory = new HelloWorldDomHandlerFactory();
const invokerFactory = new HelloWorldInvokerFactory(domHandlerFactory);
const asserterFactory = new HelloWorldAsserterFactory(domHandlerFactory);

export const helloWorldUi = {
	invoke: {
		login: invokerFactory.loginInvoker,
		product: invokerFactory.productInvoker,
		cart: invokerFactory.cartContentsInvoker,
		checkoutInformation: invokerFactory.checkoutInformationInvoker,
		checkoutOverview: invokerFactory.checkoutOverviewInvoker,
	},
	assert: {
		login: asserterFactory.loginAsserter,
		product: asserterFactory.productAsserter,
		cart: asserterFactory.cartContentsAsserter,
		checkoutInformation: asserterFactory.checkoutInformationAsserter,
		checkoutOverview: asserterFactory.checkoutOverviewAsserter,
		checkoutComplete: asserterFactory.checkoutCompleteAsserter,
	},
};

/**
 * Vervangt Playwright's uiTest(role): roep aan binnen een describe-blok.
 * Registreert een beforeEach die (indien nodig) inlogt via cy.session en de baseUrl opent.
 */
export function uiTest(role: Role = Role.User): void {
	beforeEach(() => {
		startSession(role);
	});
}
