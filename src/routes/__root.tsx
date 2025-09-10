import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { Fragment } from "react";
import { Toaster } from "@/components/ui/sonner";

const RootLayout = () => (
	<Fragment>
		<Toaster />
		<Outlet />
		<TanStackRouterDevtools />
	</Fragment>
);

export default RootLayout;

export const Route = createRootRoute({ component: RootLayout });
