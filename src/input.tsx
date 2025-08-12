import * as React from "react";
import { cn } from "./utils/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id ?? React.useId();
    return (
      <label htmlFor={inputId} className="neo-root block">
        {label && <span className="mb-1 block text-sm font-medium text-[--color-neutral-900]">{label}</span>}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            "h-10 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm outline-none",
            "placeholder:text-neutral-500",
            "focus:ring-2 focus:ring-[--color-brand-500] focus:border-transparent",
            error && "border-red-400 focus:ring-red-400",
            className
          )}
          {...props}
        />
        {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
      </label>
    );
  }
);
Input.displayName = "Input";
