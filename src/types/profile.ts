import type { Payload } from "./common";

export type ProfilePayload = {
	profile: Payload<{ bio: string; user: { name: string; email: string } }>;
};
