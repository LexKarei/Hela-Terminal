import { useRef } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { Menu } from "./Menu";
import type { MenuEntry } from "./Menu";
import { cx } from "../lib/cx";

export interface TabItem {
  id: string;
  label: ReactNode;
  /** View menu opened by the caret on the active tab. */
  menu?: ReadonlyArray<MenuEntry>;
}

export interface TabsProps {
  items: ReadonlyArray<TabItem>;
  value: string;
  onValueChange: (id: string) => void;
  /** Shows the plus button at the end of the strip. */
  onAdd?: () => void;
  /** Saved tab sets, opened by the hamburger at the far left. */
  setsMenu?: ReadonlyArray<MenuEntry>;
  "aria-label": string;
  className?: string;
}

const Caret = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
    <path d="m2 3.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Burger = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 5h10M3 8h10M3 11h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
  </svg>
);
const Plus = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
  </svg>
);

/** Page level tab strip, 32px. The active tab takes the panel colour with a 2px accent top edge. */
export function Tabs({ items, value, onValueChange, onAdd, setsMenu, className, ...aria }: TabsProps) {
  const refs = useRef(new Map<string, HTMLButtonElement>());

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (items.length === 0) return;
    const i = items.findIndex((t) => t.id === value);
    let next: TabItem | undefined;
    if (e.key === "ArrowRight") next = items[(i + 1) % items.length];
    else if (e.key === "ArrowLeft") next = items[(i - 1 + items.length) % items.length];
    else if (e.key === "Home") next = items[0];
    else if (e.key === "End") next = items[items.length - 1];
    if (!next) return;
    e.preventDefault();
    onValueChange(next.id);
    refs.current.get(next.id)?.focus();
  }

  return (
    <div className={cx("hx-tabs", className)}>
      {setsMenu ? (
        <Menu
          entries={setsMenu}
          trigger={
            <button type="button" className="hx-tabs__tool" aria-label="Saved tab sets">
              <Burger />
            </button>
          }
        />
      ) : null}
      <div role="tablist" className="hx-tabs__list" onKeyDown={onKeyDown} {...aria}>
        {items.map((t) => {
          const active = t.id === value;
          return (
            <div key={t.id} className={cx("hx-tab", active && "is-active")}>
              <button
                ref={(el) => {
                  if (el) refs.current.set(t.id, el);
                  else refs.current.delete(t.id);
                }}
                type="button"
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                className="hx-tab__btn"
                onClick={() => onValueChange(t.id)}
              >
                {t.label}
              </button>
              {active && t.menu ? (
                <Menu
                  entries={t.menu}
                  trigger={
                    <button type="button" className="hx-tab__caret" aria-label="View options">
                      <Caret />
                    </button>
                  }
                />
              ) : null}
            </div>
          );
        })}
      </div>
      {onAdd ? (
        <button type="button" className="hx-tabs__tool" aria-label="Add tab" onClick={onAdd}>
          <Plus />
        </button>
      ) : null}
    </div>
  );
}
