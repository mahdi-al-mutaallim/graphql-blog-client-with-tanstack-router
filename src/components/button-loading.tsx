import type { VariantProps } from "class-variance-authority";
import { Loader2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { buttonVariants } from "@/lib/utils";

const ButtonLoading = ({
	className,
	variant,
	size = "default",
	disabled = true,
	asChild,
	...props
}: React.ComponentProps<"button"> &
	VariantProps<typeof buttonVariants> & {
		asChild?: boolean;
	}) => {
	return (
		<Button
			className={className}
			variant={variant}
			asChild={asChild}
			size={size}
			disabled={disabled}
			{...props}
		>
			<Loader2Icon className="animate-spin" />
			Please wait
		</Button>
	);
};

export default ButtonLoading;
