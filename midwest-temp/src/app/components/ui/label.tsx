import type { LabelHTMLAttributes } from "react";

type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ className = "", ...props }: LabelProps) {
  return (
    <label
      className={`text-sm font-semibold tracking-tight text-[var(--ink)] ${className}`.trim()}
      {...props}
    />
  );
}
