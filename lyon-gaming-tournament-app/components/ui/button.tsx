import * as React from "react";
import { clsx } from "clsx";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary";
  size?: "sm" | "md";
  className?: string;
};

export const Button = React.forwardRef<HTMLButtonElement, Props>(
  ({ variant="default", size="md", className, ...props }, ref) => {
    const base = "inline-flex items-center justify-center rounded-2xl font-medium transition focus:outline-none disabled:opacity-50 disabled:pointer-events-none";
    const variants = {
      default: "bg-red-600 hover:bg-red-500 text-white",
      secondary: "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800",
    };
    const sizes = {
      sm: "text-xs px-2.5 py-1.5",
      md: "text-sm px-3.5 py-2.5",
    };
    return (
      <button ref={ref} className={clsx(base, variants[variant], sizes[size], className)} {...props} />
    );
  }
);
Button.displayName = "Button";
export default Button;
