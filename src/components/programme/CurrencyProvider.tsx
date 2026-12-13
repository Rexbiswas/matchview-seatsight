"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { CURRENCY_OPTIONS, type CurrencyCode } from "./currency";

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  cycleCurrency: () => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "EUR",
  setCurrency: () => {},
  cycleCurrency: () => {},
});

const STORAGE_KEY = "seatsight-currency";
const CURRENCY_EVENT = "seatsight-currency-change";

function isCurrencyCode(value: string | null): value is CurrencyCode {
  return value !== null && CURRENCY_OPTIONS.some((opt) => opt.code === value);
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(CURRENCY_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CURRENCY_EVENT, callback);
  };
}

function getSnapshot(): CurrencyCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isCurrencyCode(saved) ? saved : "EUR";
  } catch {
    return "EUR";
  }
}

function getServerSnapshot(): CurrencyCode {
  return "EUR";
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const currency = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setCurrency = (code: CurrencyCode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
      window.dispatchEvent(new Event(CURRENCY_EVENT));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const cycleCurrency = () => {
    const idx = CURRENCY_OPTIONS.findIndex((o) => o.code === currency);
    const next = CURRENCY_OPTIONS[(idx + 1) % CURRENCY_OPTIONS.length];
    setCurrency(next.code);
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, cycleCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  return useContext(CurrencyContext);
}
