import { CheckoutValidationMessage } from "@hello-world-ui/enums/checkout-validation-messages";

import { CustomerInformation, validCustomers } from "./customer-information";

export interface InvalidCustomerScenario {
	description: string;
	customer: CustomerInformation;
	expectedError: CheckoutValidationMessage;
}

export interface AcceptedPostalCodeScenario {
	description: string;
	postalCode: string;
}

const base = validCustomers.standard;

// Saucedemo controleert alleen op lege velden, in de volgorde voornaam → achternaam → postcode.
// Alleen de eerste fout wordt getoond.
export const invalidCustomerScenarios: InvalidCustomerScenario[] = [
	{
		description: "an empty first name",
		customer: { ...base, firstName: "" },
		expectedError: CheckoutValidationMessage.FirstNameRequired,
	},
	{
		description: "an empty last name",
		customer: { ...base, lastName: "" },
		expectedError: CheckoutValidationMessage.LastNameRequired,
	},
	{
		description: "an empty postal code",
		customer: { ...base, postalCode: "" },
		expectedError: CheckoutValidationMessage.PostalCodeRequired,
	},
	{
		description: "all fields empty (first name is validated first)",
		customer: { firstName: "", lastName: "", postalCode: "" },
		expectedError: CheckoutValidationMessage.FirstNameRequired,
	},
];

// Grenswaarden: 0 tekens wordt geweigerd (zie hierboven); alles vanaf 1 teken wordt geaccepteerd,
// want saucedemo doet geen formaat- of lengtecontrole.
export const acceptedPostalCodeScenarios: AcceptedPostalCodeScenario[] = [
	{ description: "a single character", postalCode: "1" },
	{ description: "letters only", postalCode: "abc" },
	{ description: "a single space", postalCode: " " },
	{ description: "100 characters", postalCode: "9".repeat(100) },
];
