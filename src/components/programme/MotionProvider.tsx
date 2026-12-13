"use client";

import type { ReactNode } from "react";
import { domMax, LazyMotion, MotionConfig } from "motion/react";
import { CurrencyProvider } from "./CurrencyProvider";

interface MotionProviderProps {
  children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <CurrencyProvider>{children}</CurrencyProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
