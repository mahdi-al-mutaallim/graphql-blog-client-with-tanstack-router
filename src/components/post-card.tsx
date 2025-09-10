import { Link } from "@tanstack/react-router";
import { Calendar, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/types/post";

const PostCard = ({ post }: { post: Post }) => {
	// Create excerpt from content (first 150 characters)
	const excerpt =
		post.content.length > 150
			? post.content.substring(0, 150) + "..."
			: post.content;

	return (
		<Link
			to="/posts/$postId"
			params={{ postId: post.id }}
			className="block group"
		>
			<Card className="h-full w-96 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 bg-card border-border">
				<CardHeader className="pb-3">
					<div className="flex items-center justify-between mb-2">
						<Badge
							variant={post.published ? "default" : "secondary"}
							className={
								post.published
									? "bg-accent text-accent-foreground"
									: "bg-muted text-muted-foreground"
							}
						>
							{post.published ? "Published" : "Draft"}
						</Badge>
						<div className="flex items-center text-sm text-muted-foreground">
							<Calendar className="w-4 h-4 mr-1" />
							{formatDate(post.createdAt)}
						</div>
					</div>
					<h3 className="text-xl font-bold text-card-foreground group-hover:text-green-700 transition-colors line-clamp-2">
						{post.title}
					</h3>
				</CardHeader>
				<CardContent>
					<p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
						{excerpt}
					</p>
					{post.author && (
						<div className="flex items-center text-sm text-muted-foreground">
							<User className="w-4 h-4 mr-2" />
							<span>By {post.author.name}</span>
						</div>
					)}
				</CardContent>
			</Card>
		</Link>
	);
};

export default PostCard;
