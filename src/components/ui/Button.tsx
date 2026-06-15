import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Spinner } from "./Spinner";

type Variant = "primary" | "brand";

const VARIANTS: Record<Variant, string> = {
  // Login CTA: coral fill, dark-red label, larger type.
  primary:
    "bg-primary text-primary-ink text-lg shadow-button hover:bg-primary/90",
  // Forgot / reset CTA: brand-red fill, white label.
  brand: "bg-brand text-white text-base shadow-button hover:bg-brand/90",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  isLoading?: boolean;
  /** Rendered after the label (e.g. an arrow), hidden while loading. */
  trailingIcon?: ReactNode;
}

export function Button({
  variant = "primary",
  isLoading = false,
  trailingIcon,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={cn(
        "flex w-full items-center justify-center gap-3 rounded-full py-2 font-bold",
        "transition-colors duration-150",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-60",
        VARIANTS[variant],
        className,
      )}
      {...props}
    >
      {isLoading ? <Spinner /> : children}
      {!isLoading && trailingIcon}
    </button>
  );
}
