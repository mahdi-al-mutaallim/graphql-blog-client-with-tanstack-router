import type { Payload } from "./common";

export type SignInPayload = {
	signin: Payload<string>;
};

export type SignUpPayload = {
	signup: Payload<string>;
};
