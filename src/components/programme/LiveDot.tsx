interface LiveDotProps {
  size?: "sm" | "md";
  colorClass?: string;
  ping?: boolean;
  label?: string;
}

/**
 * GPU-composited blinking/pulsing live beacon dot (transform + opacity only).
 * Automatically halts under prefers-reduced-motion via globals.css.
 */
export function LiveDot({
  size = "md",
  colorClass = "bg-signal",
  ping = true,
  label,
}: LiveDotProps) {
  const dims = size === "sm" ? "h-1.5 w-1.5" : "h-2 w-2";

  return (
    <span
      aria-label={label}
      aria-hidden={label ? undefined : true}
      title={label}
      className={`relative inline-flex shrink-0 items-center justify-center ${dims}`}
    >
      {ping && (
        <span
          className={`absolute inset-0 rounded-full ${colorClass} opacity-75 animate-ping`}
        />
      )}
      <span className={`relative inline-block rounded-full ${dims} ${colorClass}`} />
    </span>
  );
}
