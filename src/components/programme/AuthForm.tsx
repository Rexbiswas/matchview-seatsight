"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { AnimatedArrow } from "./AnimatedArrow";

type AuthMode = "signin" | "signup";

export function AuthForm() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMode, setSubmittedMode] = useState<AuthMode | null>(null);

  function switchMode(next: AuthMode) {
    setMode(next);
    setError(null);
    setSubmittedMode(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (mode === "signup") {
      if (password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    setSubmittedMode(mode);
  }

  return (
    <div className="mx-auto w-full max-w-md sm:max-w-[480px]">
      <m.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[8px] border border-hairline bg-paper p-[clamp(0.875rem,2.5vw,1.35rem)]"
      >
        {/* Animated mode switcher */}
        <div
          role="tablist"
          aria-label="Authentication mode"
          className="relative grid grid-cols-2 rounded-full border border-hairline bg-ink/5 p-1"
        >
          {(
            [
              { key: "signin", label: "Sign in" },
              { key: "signup", label: "Sign up" },
            ] as const
          ).map((tab) => {
            const isActive = mode === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => switchMode(tab.key)}
                className={`relative z-10 flex min-h-[44px] cursor-pointer items-center justify-center rounded-full text-sm font-medium transition-colors ${
                  isActive ? "text-paper" : "text-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="auth-mode-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {submittedMode ? (
            <m.div
              key="auth-submitted"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="mt-6 space-y-4"
            >
              <div className="rounded-[8px] border border-hairline p-5">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-signal"
                  />
                  Auth Preview &middot; Phase 5
                </span>
                <h2 className="mt-2 font-serif text-3xl text-ink">
                  {submittedMode === "signin"
                    ? "Welcome back"
                    : "Account preview ready"}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {submittedMode === "signin"
                    ? "Full session authentication will be connected in Phase 5."
                    : "Account creation and digital ticket passes will be connected in Phase 5."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                >
                  <span>Back to fixtures</span>
                  <AnimatedArrow />
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmittedMode(null)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-hairline px-5 text-sm font-medium text-ink hover:border-ink"
                >
                  Reset
                </button>
              </div>
            </m.div>
          ) : (
            <m.form
              key={mode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onSubmit={handleSubmit}
              className="mt-[clamp(0.75rem,1.8dvh,1rem)] space-y-[clamp(0.45rem,1.2dvh,0.65rem)]"
            >
              <div>
                <h1 className="font-serif text-[clamp(1.5rem,4vw,1.875rem)] leading-tight tracking-tight text-ink">
                  {mode === "signin" ? (
                    <>
                      Sign in to Seat<span className="italic">Sight</span>
                    </>
                  ) : (
                    <>
                      Create your <span className="italic">pass</span>
                    </>
                  )}
                </h1>
                <p className="mt-0.5 hidden text-xs text-muted sm:block sm:text-sm">
                  {mode === "signin"
                    ? "Access your saved fixtures, seat holds, and matchday passes."
                    : "Join SeatSight to reserve 3D stadium seats and track live fixtures."}
                </p>
              </div>

              <div className={mode === "signup" ? "grid grid-cols-1 gap-2.5 sm:grid-cols-2" : ""}>
                {mode === "signup" && (
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-muted"
                    >
                      Full name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex van Dijk"
                      className="mt-1 min-h-[44px] w-full rounded-[8px] border border-hairline bg-paper px-3.5 text-sm text-ink placeholder:text-muted"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="auth-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-muted"
                  >
                    Email address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="supporter@example.com"
                    className="mt-1 min-h-[44px] w-full rounded-[8px] border border-hairline bg-paper px-3.5 text-sm text-ink placeholder:text-muted"
                  />
                </div>
              </div>

              <div className={mode === "signup" ? "grid grid-cols-1 gap-2.5 sm:grid-cols-2" : ""}>
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="auth-password"
                      className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-muted"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="min-h-[24px] cursor-pointer px-1 text-xs font-medium text-muted hover:text-ink"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={mode === "signup" ? 8 : undefined}
                    autoComplete={
                      mode === "signin" ? "current-password" : "new-password"
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={
                      mode === "signup" ? "Min 8 chars" : "Enter password"
                    }
                    className="mt-1 min-h-[44px] w-full rounded-[8px] border border-hairline bg-paper px-3.5 text-sm text-ink placeholder:text-muted"
                  />
                </div>

                {mode === "signup" && (
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="auth-confirm-password"
                        className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-muted"
                      >
                        Confirm password
                      </label>
                      <span className="min-h-[24px]" aria-hidden="true" />
                    </div>
                    <input
                      id="auth-confirm-password"
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="mt-1 min-h-[44px] w-full rounded-[8px] border border-hairline bg-paper px-3.5 text-sm text-ink placeholder:text-muted"
                    />
                  </div>
                )}
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-[8px] border border-live-text/30 bg-signal/10 px-3 py-2 text-xs font-medium text-live-text"
                >
                  {error}
                </p>
              )}

              <m.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 450, damping: 28 }}
                className="group flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                <span>
                  {mode === "signin" ? "Sign in" : "Create account"}
                </span>
                <AnimatedArrow />
              </m.button>

              <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
                  or
                </span>
                <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
              </div>

              <m.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 450, damping: 28 }}
                onClick={() => {
                  setError(null);
                  setSubmittedMode(mode);
                }}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-hairline bg-paper px-6 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink/[0.03]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0"
                >
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.22 1.16-3.24 0-5.99-2.19-6.97-5.13H1.03v3.14C3.04 21.14 7.22 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.03 14.02c-.25-.73-.39-1.51-.39-2.32s.14-1.59.39-2.32V6.24H1.03A11.98 11.98 0 0 0 0 11.7c0 1.93.46 3.75 1.03 5.46l4-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.22 0 3.04 2.86 1.03 6.84l4 3.14c.98-2.94 3.73-5.23 6.97-5.23Z"
                  />
                </svg>
                <span>
                  {mode === "signin"
                    ? "Continue with Google"
                    : "Sign up with Google"}
                </span>
              </m.button>
            </m.form>
          )}
        </AnimatePresence>
      </m.div>
    </div>
  );
}
