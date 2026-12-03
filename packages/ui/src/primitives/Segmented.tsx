import { useRef } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { cx } from "../lib/cx";

export interface SegmentedOption<T extends string> {
  value: T;
  label: ReactNode;
  disabled?: boolean;
  title?: string;
  /** Small trailing content, for example the Parallel premium chip. */
  adornment?: ReactNode;
}

export interface SegmentedProps<T extends string> {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onValueChange: (value: T) => void;
  "aria-label": string;
  className?: string;
}

/** Shared border, active fill accent, 24px. Used for LTM/Q/Y and Local/USD/Parallel. */
export function Segmented<T extends string>({
  options,
  value,
  onValueChange,
  className,
  ...aria
}: SegmentedProps<T>) {
  const refs = useRef(new Map<T, HTMLButtonElement>());

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const enabled = options.filter((o) => !o.disabled);
    if (enabled.length === 0) return;
    const i = enabled.findIndex((o) => o.value === value);
    let next: SegmentedOption<T> | undefined;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = enabled[(i + 1) % enabled.length];
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = enabled[(i - 1 + enabled.length) % enabled.length];
    else if (e.key === "Home") next = enabled[0];
    else if (e.key === "End") next = enabled[enabled.length - 1];
    if (!next) return;
    e.preventDefault();
    onValueChange(next.value);
    refs.current.get(next.value)?.focus();
  }

  return (
    <div role="radiogroup" className={cx("hx-seg", className)} onKeyDown={onKeyDown} {...aria}>
      {options.map((o) => {
        const checked = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              if (el) refs.current.set(o.value, el);
              else refs.current.delete(o.value);
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            disabled={o.disabled}
            title={o.title}
            className={cx("hx-seg__item", checked && "is-active")}
            onClick={() => onValueChange(o.value)}
          >
            {o.label}
            {o.adornment ? <span className="hx-seg__adorn">{o.adornment}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
