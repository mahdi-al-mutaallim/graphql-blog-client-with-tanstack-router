import { useMutation } from "@apollo/client/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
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
import { Textarea } from "@/components/ui/textarea";
import { SIGNUP_USER } from "@/lib/api";
import type { SignUpPayload } from "@/types/auth";

const SignupPage = () => {
	const navigate = useNavigate();
	const [showPassword, setShowPassword] = React.useState(false);
	const [signup, { data, loading, error }] =
		useMutation<SignUpPayload>(SIGNUP_USER);

	const formSchema = z.object({
		name: z.string().min(2, "Name must be at least 2 characters"),
		bio: z.string().max(160, "Bio must be at most 160 characters").optional(),
		email: z.email("Invalid email address"),
		password: z.string().min(6, "Password must be at least 6 characters"),
	});

	const form = useForm({
		defaultValues: { name: "", bio: "", email: "", password: "" },
		resolver: zodResolver(formSchema),
	});

	const onSubmit = (values: z.infer<typeof formSchema>) => {
		signup({ variables: values });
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
		if (data && data.signup) {
			if (data.signup.success) {
				toast.success(data.signup.message);
			}
			if (data.signup.data) {
				localStorage.setItem("token", data.signup.data);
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
							<CardTitle className="text-center text-2xl">Sign Up</CardTitle>
						</CardHeader>
						<CardContent>
							<Form {...form}>
								<form onSubmit={form.handleSubmit(onSubmit)}>
									<div className="flex flex-col gap-6">
										<FormField
											control={form.control}
											name="name"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Name</FormLabel>
													<FormControl>
														<Input type="text" required {...field} />
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
										<FormField
											control={form.control}
											name="bio"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Bio</FormLabel>
													<FormControl>
														<Textarea className="resize-none" {...field} />
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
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
										<div className="flex flex-col gap-3">
											{!form.formState.isSubmitting || !loading ? (
												<Button
													type="submit"
													className="w-full"
													disabled={!form.formState.isDirty}
												>
													Sign Up
												</Button>
											) : (
												<ButtonLoading />
											)}
										</div>
									</div>
									<div className="mt-10 text-center text-sm">
										Already have an account?{" "}
										<Link to="/signin" className="underline underline-offset-4">
											Sign in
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

export const Route = createFileRoute("/signup")({ component: SignupPage });

export default SignupPage;
