import type { HTMLAttributes } from "react";
import { cx } from "../lib/cx";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** The nav item or row this badge belongs to is active: the border takes the accent. */
  active?: boolean;
}

/** Function code badge, for example FA or GP. Mono, 1px border, radius 3, 34px minimum. */
export function Badge({ active, className, children, ...rest }: BadgeProps) {
  return (
    <span className={cx("hx-badge", active && "hx-badge--active", className)} {...rest}>
      {children}
    </span>
  );
}
