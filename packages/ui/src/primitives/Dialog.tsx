import * as RD from "@radix-ui/react-dialog";
import type { ReactNode } from "react";
import { cx } from "../lib/cx";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Keep the title for screen readers but do not draw it. */
  hideTitle?: boolean;
  /** 400, 520 or 640 px wide. 640 matches the command palette. */
  size?: "sm" | "md" | "lg";
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  hideTitle,
  size = "md",
  footer,
  children,
  className,
}: DialogProps) {
  return (
    <RD.Root open={open} onOpenChange={onOpenChange}>
      <RD.Portal>
        <RD.Overlay className="hx-scrim" />
        <RD.Content className={cx("hx-dialog", `hx-dialog--${size}`, className)}>
          <header className={cx("hx-dialog__head", hideTitle && "hx-sr-only")}>
            <RD.Title className="hx-dialog__title">{title}</RD.Title>
            {!hideTitle && (
              <RD.Close className="hx-dialog__close" aria-label="Close">
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                </svg>
              </RD.Close>
            )}
          </header>
          <RD.Description className={description ? "hx-dialog__desc" : "hx-sr-only"}>
            {description ?? title}
          </RD.Description>
          <div className="hx-dialog__body">{children}</div>
          {footer ? <footer className="hx-dialog__foot">{footer}</footer> : null}
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  );
}
