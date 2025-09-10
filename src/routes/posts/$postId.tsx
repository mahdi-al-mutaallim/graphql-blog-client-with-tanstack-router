import { useQuery } from "@apollo/client/react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Mail, User } from "lucide-react";
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GET_BLOG } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import type { PostPayload } from "@/types/post";

const BlogPage = () => {
	const { postId } = Route.useParams();
	const navigate = useNavigate();
	const { loading, error, data } = useQuery<PostPayload>(GET_BLOG, {
		variables: { postId },
		skip: !postId,
	});

	React.useEffect(() => {
		const token = localStorage.getItem("token");
		if (!token) {
			navigate({ to: "/signin", viewTransition: true, replace: true });
		}
	}, [navigate]);

	if (error) return <p>Error: {error.message}</p>;

	const blog = data?.post?.data;

	if (!blog || loading) return <p>Loading...</p>;

	return (
		<div className="min-h-screen bg-background">
			<div className="container mx-auto px-4 py-8">
				{/* Back button */}
				<div className="mb-8">
					<Link to="/posts">
						<Button
							variant="ghost"
							className="text-muted-foreground hover:text-foreground"
						>
							<ArrowLeft className="w-4 h-4 mr-2" />
							Back to Blog
						</Button>
					</Link>
				</div>

				{/* Blog header */}
				<article className="max-w-4xl mx-auto">
					<header className="mb-8">
						<div className="flex items-center gap-4 mb-4">
							<Badge
								variant={blog.published ? "default" : "secondary"}
								className={
									blog.published
										? "bg-accent text-accent-foreground"
										: "bg-muted text-muted-foreground"
								}
							>
								{blog.published ? "Published" : "Draft"}
							</Badge>
							<div className="flex items-center text-sm text-muted-foreground">
								<Calendar className="w-4 h-4 mr-1" />
								{formatDate(blog.createdAt)}
							</div>
						</div>

						<h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
							{blog.title}
						</h1>

						{blog.author && (
							<div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
								<div className="flex items-center text-sm text-card-foreground">
									<User className="w-4 h-4 mr-2" />
									<span className="font-medium">{blog.author.name}</span>
								</div>
								<div className="flex items-center text-sm text-muted-foreground">
									<Mail className="w-4 h-4 mr-2" />
									<span>{blog.author.email}</span>
								</div>
							</div>
						)}
					</header>

					{/* Blog content */}
					<div className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-foreground prose-p:leading-relaxed prose-strong:text-foreground prose-code:text-foreground prose-pre:bg-muted prose-pre:text-foreground">
						{blog.content}
					</div>
				</article>
			</div>
		</div>
	);
};

export const Route = createFileRoute("/posts/$postId")({
	component: BlogPage,
});

export default BlogPage;
