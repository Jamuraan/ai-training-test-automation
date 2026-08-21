import path from "path";

import { credentials } from "@configuration/env-vars";

export interface TestUser {
	username?: string;
	password?: string;
	authFileUi?: string;
	authFileApi?: string;
	role: string;
}

export enum Role {
	UnknownUser = "unknown-user",
	User = "user",
	Anonymous = "anonymous",
}

export abstract class TestUserProvider {
	static getTestUser(role: Role): TestUser {
		switch (role) {
			case Role.UnknownUser:
				return {
					username: credentials.UNKNOWN_USERNAME,
					password: credentials.UNKNOWN_PASSWORD,
					role: Role.UnknownUser,
					authFileApi: this.getAuthFileApi(role),
					authFileUi: this.getAuthFileUi(role),
				};
			case Role.User:
				return {
					username: credentials.STANDARD_USERNAME,
					password: credentials.STANDARD_PASSWORD,
					role: Role.User,
					authFileApi: this.getAuthFileApi(role),
					authFileUi: this.getAuthFileUi(role),
				};
			case Role.Anonymous:
				return {
					role: Role.Anonymous,
				};
			default:
				throw new Error(`Role ${String(role)} not supported`);
		}
	}

	private static getAuthFileUi(role: Role): string {
		return path.join(__dirname, `./ui/user-${role}.json`);
	}

	private static getAuthFileApi(role: Role): string {
		return path.join(__dirname, `./api/user-${role}.json`);
	}
}
