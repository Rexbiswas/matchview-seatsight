"use client";

import * as m from "motion/react-m";

interface AnimatedArrowProps {
  direction?: "right" | "left";
  className?: string;
}

/**
 * Dual-arrow shoot-through micro-interaction driven by parent `.group` hover/focus
 * and Framer Motion tap/hover spring on the badge. Uses transform & opacity only.
 */
export function AnimatedArrow({
  direction = "right",
  className = "",
}: AnimatedArrowProps) {
  const isLeft = direction === "left";
  const pathD = isLeft ? "M13 8H3M3 8L7 4M3 8L7 12" : "M3 8H13M13 8L9 4M13 8L9 12";

  return (
    <m.span
      aria-hidden="true"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
      className={`relative inline-flex h-4 w-4 items-center justify-center overflow-hidden ${className}`}
    >
      {/* Primary arrow: exits in direction of travel on hover/focus */}
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className={`h-4 w-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isLeft
            ? "group-hover:-translate-x-5 group-focus-visible:-translate-x-5"
            : "group-hover:translate-x-5 group-focus-visible:translate-x-5"
        } group-hover:opacity-0 group-focus-visible:opacity-0`}
      >
        <path
          d={pathD}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Trailing arrow: enters from opposite side on hover/focus */}
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className={`absolute inset-0 h-4 w-4 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isLeft
            ? "translate-x-5 group-hover:translate-x-0 group-focus-visible:translate-x-0"
            : "-translate-x-5 group-hover:translate-x-0 group-focus-visible:translate-x-0"
        } group-hover:opacity-100 group-focus-visible:opacity-100`}
      >
        <path
          d={pathD}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </m.span>
  );
}
