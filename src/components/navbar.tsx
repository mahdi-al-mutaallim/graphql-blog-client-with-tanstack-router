import { useQuery } from "@apollo/client/react";
import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, User2 } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { GET_PROFILE } from "@/lib/api";
import type { ProfilePayload } from "@/types/profile";

const Navbar = () => {
	const navigate = useNavigate();
	const { client, loading, error, data } = useQuery<ProfilePayload>(
		GET_PROFILE,
		{
			fetchPolicy: "network-only",
		},
	);
	if (error) {
		console.log("error", error);
		toast.error(error.message);
	}

	const handleLogout = () => {
		localStorage.removeItem("token");
		client.resetStore();
		navigate({ to: "/signin", viewTransition: true, replace: true });
	};

	return (
		<nav className="w-full p-4 text-white">
			<div className="flex justify-between items-center max-w-7xl mx-auto">
				<h1 className="text-lg font-bold">الل</h1>
				<DropdownMenu>
					<DropdownMenuTrigger>
						<Avatar className="h-8 w-8 rounded-lg">
							<AvatarFallback className="rounded-lg">
								{loading ? "UP" : data?.profile.data?.user.name.charAt(0)}
							</AvatarFallback>
						</Avatar>
					</DropdownMenuTrigger>
					<DropdownMenuContent>
						<DropdownMenuLabel>My Account</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuItem>
							{/* <Link to="/profile"> */}
							<User2 />
							Profile
							{/* </Link> */}
						</DropdownMenuItem>
						<DropdownMenuItem onClick={handleLogout}>
							<LogOut />
							Log out
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</nav>
	);
};

export default Navbar;
