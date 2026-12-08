export interface CustomerInformation {
	firstName: string;
	lastName: string;
	postalCode: string;
}

export const validCustomers = {
	standard: { firstName: "Jan", lastName: "Jansen", postalCode: "1234 AB" },
	alternative: { firstName: "Fatima", lastName: "El Amrani", postalCode: "3511 AB" },
} satisfies Record<string, CustomerInformation>;
