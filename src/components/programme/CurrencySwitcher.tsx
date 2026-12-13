"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { CURRENCY_OPTIONS, getCurrencyOption } from "./currency";
import { useCurrency } from "./CurrencyProvider";

export function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = getCurrencyOption(currency);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative hidden sm:block">
      <m.button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Convert currency (current: ${current.country} ${current.code})`}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 440, damping: 28 }}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-paper px-3.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
      >
        <span className="tabular-nums">{current.symbol.trim()}</span>
        <span>{current.code}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className={`h-3.5 w-3.5 text-muted transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </m.button>

      <AnimatePresence>
        {open && (
          <m.ul
            role="listbox"
            aria-label="Select country currency"
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-[8px] border border-hairline bg-paper p-1.5 shadow-xl"
          >
            {CURRENCY_OPTIONS.map((option) => {
              const selected = option.code === currency;
              return (
                <li key={option.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      setCurrency(option.code);
                      setOpen(false);
                    }}
                    className={`flex min-h-[40px] w-full cursor-pointer items-center justify-between rounded-[6px] px-3 text-left text-xs transition-colors ${
                      selected
                        ? "bg-ink font-semibold text-paper"
                        : "text-ink hover:bg-ink/5"
                    }`}
                  >
                    <span>{option.country}</span>
                    <span className="tabular-nums opacity-80">
                      {option.symbol.trim()} {option.code}
                    </span>
                  </button>
                </li>
              );
            })}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
