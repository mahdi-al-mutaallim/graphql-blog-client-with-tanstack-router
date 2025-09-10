import { useQuery } from "@apollo/client/react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Loader } from "lucide-react";
import React from "react";
import { toast } from "sonner";
import Navbar from "@/components/navbar";
import PostCard from "@/components/post-card";
import { GET_BLOGS } from "@/lib/api";
import type { PostsPayload } from "@/types/post";

const PostsPage: React.FC = () => {
	const navigate = useNavigate();
	const { loading, error, data } = useQuery<PostsPayload>(GET_BLOGS);

	React.useEffect(() => {
		const token = localStorage.getItem("token");
		if (!token) {
			navigate({ to: "/signin", viewTransition: true, replace: true });
		}
	}, [navigate]);

	if (loading)
		return (
			<div className="min-h-screen flex justify-center items-center">
				<Loader className="animate-spin" />
			</div>
		);

	if (error) {
		console.log("error", error);
		toast.error(error.message);
	}

	const posts = data?.posts?.data ?? [];

	return (
		<main>
			<Navbar />
			<div className="container mx-auto flex flex-col items-center gap-16 pt-10">
				<div className="text-center">
					<h2 className="mx-auto mb-6 text-3xl font-semibold text-pretty md:text-4xl lg:max-w-3xl">
						Blogs
					</h2>
					<p className="mx-auto max-w-3xl text-muted-foreground md:text-lg">
						Discover the latest trends, tips, and best practices in modern web
						development. From UI components to design systems, stay updated with
						our expert insights.
					</p>
				</div>

				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
					{posts.slice(0, 6).map((post) => (
						<PostCard key={post.id} post={post} />
					))}
				</div>
			</div>
		</main>
	);
};

export const Route = createFileRoute("/posts/")({ component: PostsPage });

export default PostsPage;
