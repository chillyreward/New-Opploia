import * as React from "react";
import { cn } from "@/lib/utils"; // Assuming your utils exports 'cn'

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost";
  asChild?: boolean;
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", asChild = false, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center text-sm font-medium transition-all duration-300 ease-in-out focus:outline-none disabled:opacity-50 disabled:pointer-events-none px-6 py-3 uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98]",
          variant === "default" && "bg-oppolia-primary text-oppolia-background hover:bg-oppolia-accent",
          variant === "outline" && "border border-oppolia-primary text-oppolia-primary bg-transparent hover:bg-oppolia-primary hover:text-oppolia-background",
          variant === "ghost" && "bg-transparent text-oppolia-primary hover:bg-black/5",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
