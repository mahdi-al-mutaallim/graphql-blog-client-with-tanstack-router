import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckIcon, LogIn, Moon, Sun } from "lucide-react";
import { BackgroundLines } from "@/components/ui/background-lines";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useTheme from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

const Index = () => {
	const { theme, setTheme } = useTheme();
	return (
		<div className="min-h-screen relative flex flex-col select-none">
			<div className="flex justify-end items-center gap-2 p-4 absolute top-0 right-0 z-10">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="outline" size="icon" className="cursor-pointer">
							<Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
							<Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
							<span className="sr-only">Toggle theme</span>
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuItem
							onClick={() => setTheme("light")}
							className="cursor-pointer"
						>
							<CheckIcon
								className={cn(theme === "light" ? "visible" : "invisible")}
							/>{" "}
							Light
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => setTheme("dark")}
							className="cursor-pointer"
						>
							<CheckIcon
								className={cn(theme === "dark" ? "visible" : "invisible")}
							/>{" "}
							Dark
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => setTheme("system")}
							className="cursor-pointer"
						>
							<CheckIcon
								className={cn(theme === "system" ? "visible" : "invisible")}
							/>{" "}
							System
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
				<Button variant="outline" size="icon" className="cursor-pointer">
					<Link to="/signin">
						<LogIn className="h-[1.2rem] w-[1.2rem]" />
					</Link>
					<span className="sr-only">Sign In</span>
				</Button>
			</div>

			<BackgroundLines className="flex items-center justify-center w-full flex-col px-4">
				<h2 className="bg-clip-text text-transparent text-center bg-gradient-to-b from-neutral-900 to-neutral-700 dark:from-neutral-600 dark:to-white text-2xl md:text-4xl lg:text-7xl font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight">
					ٱلْمَلِكُ, <br /> Al-Malik
				</h2>
				<p className="max-w-xl mx-auto text-sm md:text-lg text-neutral-700 dark:text-neutral-400 text-center">
					The Sovereign Lord, The One with the complete Dominion, the One Whose
					Dominion is clear from imperfection
				</p>
			</BackgroundLines>
		</div>
	);
};

export const Route = createFileRoute("/")({ component: Index });

export default Index;
