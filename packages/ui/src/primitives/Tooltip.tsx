import * as RT from "@radix-ui/react-tooltip";
import type { ReactElement, ReactNode } from "react";

export const TooltipProvider = ({ children }: { children: ReactNode }) => (
  <RT.Provider delayDuration={400} skipDelayDuration={150}>
    {children}
  </RT.Provider>
);

export interface TooltipProps {
  content: ReactNode;
  /** Shortcut or function code shown in mono beside the text, for example Ctrl+K or FA. */
  shortcut?: string;
  side?: "top" | "right" | "bottom" | "left";
  /** The trigger. Must accept a ref. */
  children: ReactElement;
}

export function Tooltip({ content, shortcut, side = "top", children }: TooltipProps) {
  return (
    <RT.Root>
      <RT.Trigger asChild>{children}</RT.Trigger>
      <RT.Portal>
        <RT.Content className="hx-tooltip" side={side} sideOffset={6} collisionPadding={8}>
          <span>{content}</span>
          {shortcut ? <kbd className="hx-kbd">{shortcut}</kbd> : null}
        </RT.Content>
      </RT.Portal>
    </RT.Root>
  );
}
