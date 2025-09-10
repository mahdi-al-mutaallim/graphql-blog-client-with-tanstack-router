import { useMutation } from "@apollo/client/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import ButtonLoading from "@/components/button-loading";
import { BackgroundLines } from "@/components/ui/background-lines";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { SIGNIN_USER } from "@/lib/api";
import type { SignInPayload } from "@/types/auth";

const SigninPage = () => {
	const [showPassword, setShowPassword] = React.useState(false);
	const navigate = useNavigate();
	const [signin, { data, loading, error }] =
		useMutation<SignInPayload>(SIGNIN_USER);

	const formSchema = z.object({
		email: z.email("Invalid email address"),
		password: z
			.string()
			.trim()
			.min(6, "Password must be at least 6 characters"),
	});

	const form = useForm({
		defaultValues: { email: "", password: "" },
		resolver: zodResolver(formSchema),
	});

	const onSubmit = (values: z.infer<typeof formSchema>) => {
		signin({ variables: values });
	};

	if (error) {
		console.log("error", error);
		toast.error(error.message);
	}

	React.useEffect(() => {
		const token = localStorage.getItem("token");
		if (token) {
			navigate({ to: "/posts", viewTransition: true, replace: true });
		}
		if (data && data.signin) {
			if (data.signin.success) {
				toast.success(data.signin.message);
			}
			if (data.signin.data) {
				localStorage.setItem("token", data.signin.data);
				navigate({ to: "/posts", viewTransition: true, replace: true });
			}
		}
	}, [data, navigate]);

	return (
		<main className="flex min-h-screen items-center justify-center">
			<BackgroundLines className="flex items-center justify-center w-full flex-col px-4">
				<div className="flex flex-col gap-6 w-full max-w-sm">
					<Card className="bg-transparent border-none z-50">
						<div className="text-center text-2xl">الل</div>
						<CardHeader>
							<CardTitle className="text-center text-2xl">Sign In</CardTitle>
						</CardHeader>
						<CardContent>
							<Form {...form}>
								<form
									onSubmit={form.handleSubmit(onSubmit)}
									className="space-y-8"
								>
									<div className="flex flex-col gap-6">
										<FormField
											control={form.control}
											name="email"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Email</FormLabel>
													<FormControl>
														<Input type="email" required {...field} />
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
										<div className="grid gap-3 relative">
											<FormField
												name="password"
												control={form.control}
												render={({ field }) => (
													<FormItem>
														<FormLabel>Password</FormLabel>
														<FormControl>
															<Input
																type={showPassword ? "text" : "password"}
																required
																{...field}
															/>
														</FormControl>
														<FormMessage />
													</FormItem>
												)}
											/>
											<div
												className="border-none bg-transparent absolute z-50 right-3 top-7.5"
												onClick={() => setShowPassword(!showPassword)}
											>
												{showPassword ? (
													<EyeOff className="cursor-pointer size-5" />
												) : (
													<Eye className="cursor-pointer size-5" />
												)}
											</div>
										</div>
										{!form.formState.isSubmitting || !loading ? (
											<Button
												type="submit"
												className="w-full"
												disabled={!form.formState.isDirty}
											>
												Sign In
											</Button>
										) : (
											<ButtonLoading />
										)}
									</div>
									<div className="mt-10 text-center text-sm">
										Need an account?{" "}
										<Link to="/signup" className="underline underline-offset-4">
											Sign up
										</Link>
									</div>
								</form>
							</Form>
						</CardContent>
					</Card>
				</div>
			</BackgroundLines>
		</main>
	);
};

export const Route = createFileRoute("/signin")({ component: SigninPage });

export default SigninPage;
