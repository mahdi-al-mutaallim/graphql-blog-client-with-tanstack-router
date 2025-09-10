import type { Payload } from "./common";

export type Author = { name: string; email: string };

export type Post = {
	id: string;
	title: string;
	content: string;
	published: boolean;
	createdAt: string;
	author: Author | null;
};

export type PostsPayload = {
	posts: Payload<Post[]>;
};

export type PostPayload = {
	post: Payload<Post>;
};
