import { Products } from "@hello-world-ui/enums/products";

import { CustomerInformation, validCustomers } from "./customer-information";

export interface Order {
	description: string;
	customer: CustomerInformation;
	products: Products[];
}

// Products.RedTShirt is bewust weggelaten: de enum-naam komt niet overeen met de site (zie module 4).
export const productCombinations: Order[] = [
	{
		description: "a single product",
		customer: validCustomers.standard,
		products: [Products.Backpack],
	},
	{
		description: "two products",
		customer: validCustomers.alternative,
		products: [Products.Backpack, Products.BikeLight],
	},
	{
		description: "many products",
		customer: validCustomers.standard,
		products: [Products.Backpack, Products.BikeLight, Products.BoltTShirt, Products.FleeceJacket, Products.Onesie],
	},
];
