import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../lib/cx";

type Common = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  /** 28px by default, 24px for dense toolbars. */
  size?: "md" | "sm";
  children: ReactNode;
};

export type ButtonProps =
  | (Common & {
      variant?: "primary" | "ghost";
      icon?: ReactNode;
    })
  | (Common & {
      variant: "icon";
      /** Icon only buttons have no visible label, so an accessible name is required. */
      "aria-label": string;
      icon?: never;
    });

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(props, ref) {
  const { variant = "ghost", size = "md", className, type = "button", children, icon, ...rest } = props;
  return (
    <button
      ref={ref}
      type={type}
      className={cx("hx-btn", `hx-btn--${variant}`, size === "sm" && "hx-btn--sm", className)}
      {...rest}
    >
      {icon ? <span className="hx-btn__icon" aria-hidden="true">{icon}</span> : null}
      {children}
    </button>
  );
});
