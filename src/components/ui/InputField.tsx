import type { InputHTMLAttributes, ReactNode, Ref } from "react";
import { useId } from "react";
import { cn } from "@/lib/cn";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  /** Rendered on the label row, end-aligned (e.g. a "Forgot password?" link). */
  labelAction?: ReactNode;
  /** Rendered inside the field at the end edge (e.g. a password reveal toggle). */
  endAdornment?: ReactNode;
  /** Override fill/radius to match a specific screen. */
  fieldClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

export function InputField({
  label,
  error,
  labelAction,
  endAdornment,
  fieldClassName,
  id,
  className,
  ref,
  ...props
}: InputFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={cn("flex w-full flex-col gap-1", className)}>
      <div className="flex items-center justify-between px-2">
        <label
          htmlFor={inputId}
          className="text-sm font-semibold tracking-[0.14px] text-ink-muted"
        >
          {label}
        </label>
        {labelAction}
      </div>
      <div className="relative">
        <input
          id={inputId}
          ref={ref}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "w-full rounded-input border border-line bg-field px-6 py-[10px] text-base text-ink",
            "placeholder:text-placeholder outline-none transition-colors",
            "focus:border-brand",
            endAdornment && "pe-14",
            error && "border-danger focus:border-danger",
            fieldClassName,
          )}
          {...props}
        />
        {endAdornment && (
          <div className="absolute inset-y-0 end-4 flex items-center">
            {endAdornment}
          </div>
        )}
      </div>
      {error && (
        <p id={errorId} role="alert" className="px-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
