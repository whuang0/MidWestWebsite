import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className = "", type = "button", variant = "primary", ...props },
  ref,
) {
  const variantClass =
    variant === "secondary"
      ? "border border-[var(--border)] bg-white text-[var(--ink)] hover:border-[var(--accent)]"
      : "bg-[var(--ink)] text-white hover:-translate-y-0.5 hover:bg-[var(--accent)]";

  return (
    <button
      ref={ref}
      type={type}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition ${variantClass} ${className}`.trim()}
      {...props}
    />
  );
});
