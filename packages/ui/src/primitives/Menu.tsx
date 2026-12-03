import * as DM from "@radix-ui/react-dropdown-menu";
import type { ReactElement, ReactNode } from "react";
import { cx } from "../lib/cx";

export type MenuEntry =
  | {
      type?: "item";
      id: string;
      label: ReactNode;
      icon?: ReactNode;
      shortcut?: string;
      disabled?: boolean;
      danger?: boolean;
      onSelect?: () => void;
    }
  | {
      type: "checkbox";
      id: string;
      label: ReactNode;
      checked: boolean;
      onCheckedChange: (checked: boolean) => void;
      disabled?: boolean;
    }
  | {
      type: "radio-group";
      id: string;
      value: string;
      onValueChange: (value: string) => void;
      items: ReadonlyArray<{ value: string; label: ReactNode; disabled?: boolean }>;
    }
  | { type: "label"; id: string; label: ReactNode }
  | { type: "separator"; id: string };

export interface MenuProps {
  /** The trigger element. Must accept a ref. */
  trigger: ReactElement;
  entries: ReadonlyArray<MenuEntry>;
  align?: "start" | "center" | "end";
  side?: "top" | "right" | "bottom" | "left";
  onOpenChange?: (open: boolean) => void;
}

const Check = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Dot = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <circle cx="6" cy="6" r="2.5" fill="currentColor" />
  </svg>
);

export function Menu({ trigger, entries, align = "start", side = "bottom", onOpenChange }: MenuProps) {
  return (
    <DM.Root modal={false} onOpenChange={onOpenChange}>
      <DM.Trigger asChild>{trigger}</DM.Trigger>
      <DM.Portal>
        <DM.Content className="hx-menu" align={align} side={side} sideOffset={4} collisionPadding={8}>
          {entries.map((e) => {
            switch (e.type) {
              case "separator":
                return <DM.Separator key={e.id} className="hx-menu__sep" />;
              case "label":
                return <DM.Label key={e.id} className="hx-menu__label">{e.label}</DM.Label>;
              case "checkbox":
                return (
                  <DM.CheckboxItem
                    key={e.id}
                    className="hx-menu__item hx-menu__item--check"
                    checked={e.checked}
                    disabled={e.disabled}
                    onCheckedChange={e.onCheckedChange}
                  >
                    <DM.ItemIndicator className="hx-menu__indicator"><Check /></DM.ItemIndicator>
                    {e.label}
                  </DM.CheckboxItem>
                );
              case "radio-group":
                return (
                  <DM.RadioGroup key={e.id} value={e.value} onValueChange={e.onValueChange}>
                    {e.items.map((r) => (
                      <DM.RadioItem
                        key={r.value}
                        value={r.value}
                        disabled={r.disabled}
                        className="hx-menu__item hx-menu__item--check"
                      >
                        <DM.ItemIndicator className="hx-menu__indicator"><Dot /></DM.ItemIndicator>
                        {r.label}
                      </DM.RadioItem>
                    ))}
                  </DM.RadioGroup>
                );
              default:
                return (
                  <DM.Item
                    key={e.id}
                    className={cx("hx-menu__item", e.danger && "hx-menu__item--danger")}
                    disabled={e.disabled}
                    onSelect={() => e.onSelect?.()}
                  >
                    {e.icon ? <span className="hx-menu__icon" aria-hidden="true">{e.icon}</span> : null}
                    <span className="hx-menu__text">{e.label}</span>
                    {e.shortcut ? <kbd className="hx-kbd">{e.shortcut}</kbd> : null}
                  </DM.Item>
                );
            }
          })}
        </DM.Content>
      </DM.Portal>
    </DM.Root>
  );
}
