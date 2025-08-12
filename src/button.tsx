import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./utils/cn";

const styles = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--color-brand-500] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary: "bg-[--color-brand-500] text-white hover:bg-[--color-brand-700]",
        ghost: "bg-transparent hover:bg-[--color-neutral-50] text-[--color-neutral-900]",
        danger: "bg-[--color-danger] text-white hover:bg-red-600"
      },
      size: { sm: "h-9 px-3 text-sm", md: "h-10 px-4 text-sm", lg: "h-11 px-5 text-base" },
      loading: { true: "relative text-transparent pointer-events-none" }
    },
    defaultVariants: { variant: "primary", size: "md" }
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof styles> {
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, children, ...props }, ref) => (
    <button ref={ref} className={cn("neo-root", styles({ variant, size, loading: isLoading }), className)} {...props}>
      <span className={cn(isLoading && "invisible")}>{children}</span>
      {isLoading && (
        <span aria-hidden className="absolute inset-0 grid place-items-center">
          <svg viewBox="0 0 24 24" className="h-5 w-5 animate-spin">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity=".25" />
            <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="4" fill="none" />
          </svg>
        </span>
      )}
    </button>
  )
);
Button.displayName = "Button";
