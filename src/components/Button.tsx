import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "filled" | "transparent";
  showArrow?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "filled", showArrow = true, children, ...props }, ref) => {
    return (
      <button
        className={cn(variant === "transparent" ? "btn-transparent" : "btn-filled", className)}
        ref={ref}
        {...props}
      >
        {children}
        {showArrow ? <span aria-hidden>↗</span> : null}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
