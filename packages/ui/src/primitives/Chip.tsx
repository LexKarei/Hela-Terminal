import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../lib/cx";

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** `range` is the 1D to ALL chip, radius 4. `default` is a filter or exchange chip, radius 2. */
  variant?: "default" | "range";
  selected?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { variant = "default", selected = false, icon, className, type = "button", children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      className={cx("hx-chip", variant === "range" && "hx-chip--range", selected && "is-selected", className)}
      {...rest}
    >
      {icon ? <span className="hx-chip__icon" aria-hidden="true">{icon}</span> : null}
      {children}
    </button>
  );
});
