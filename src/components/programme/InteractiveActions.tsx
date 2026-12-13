"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { MockMatch } from "@/modules/fixtures";

interface InteractiveActionsProps {
  matches: readonly MockMatch[];
}

export function InteractiveActions({ matches }: InteractiveActionsProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");
  const [signInSubmitted, setSignInSubmitted] = useState(false);

  useEffect(() => {
    if (!searchOpen && !signInOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setSignInOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, signInOpen]);

  const filteredResults = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return matches;
    return matches.filter((m) =>
      [m.homeTeam.name, m.awayTeam.name, m.league.name, m.venue.name]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [matches, query]);

  return (
    <>
      <div className="flex items-center gap-3">
        <m.button
          type="button"
          aria-label="Search fixtures"
          aria-expanded={searchOpen}
          whileHover={{ scale: 1.08, rotate: -10 }}
          whileTap={{ scale: 0.92, rotate: 8 }}
          animate={{
            rotate: searchOpen ? 90 : 0,
          }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          onClick={() => {
            setSignInOpen(false);
            setSearchOpen(true);
          }}
          className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors ${
            searchOpen
              ? "border-ink bg-ink text-paper"
              : "border-hairline bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper"
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-[18px] w-[18px]"
          >
            <circle
              cx="9"
              cy="9"
              r="5.75"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M13.2 13.2L17 17"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </m.button>

        <m.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setSearchOpen(false);
            setSignInSubmitted(false);
            setSignInOpen(true);
          }}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-ink/25 px-5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
        >
          Sign in
        </m.button>
      </div>

      {/* Portaled Modals so fixed backdrop blurs the full viewport, not just sticky header */}
      {typeof document !== "undefined" &&
        createPortal(
          <>
            {/* Search Modal */}
            <AnimatePresence>
              {searchOpen && (
                <m.div
                  key="search-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="fixed inset-0 z-50 flex items-start justify-center bg-ink/35 px-4 pt-24 backdrop-blur-md"
                  onClick={() => setSearchOpen(false)}
                >
                  <m.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="search-modal-title"
                    initial={{ opacity: 0, y: -12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-lg rounded-[8px] border border-hairline bg-paper p-5 shadow-2xl"
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-hairline pb-3">
                      <h2
                        id="search-modal-title"
                        className="font-serif text-2xl text-ink"
                      >
                        Search fixtures
                      </h2>
                      <button
                        type="button"
                        onClick={() => setSearchOpen(false)}
                        aria-label="Close search"
                        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-hairline text-sm text-ink hover:border-ink"
                      >
                        &times;
                      </button>
                    </div>

                    <label htmlFor="fixture-search-input" className="sr-only">
                      Search teams, leagues, or stadiums
                    </label>
                    <input
                      id="fixture-search-input"
                      type="search"
                      autoFocus
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search team, league, or stadium..."
                      className="mt-4 min-h-[44px] w-full rounded-[8px] border border-hairline bg-paper px-3.5 text-sm text-ink placeholder:text-muted"
                    />

                    <ul
                      data-lenis-prevent
                      className="mt-4 max-h-72 divide-y divide-hairline overflow-y-auto border-t border-hairline"
                    >
                      {filteredResults.length === 0 ? (
                        <li className="py-6 text-center text-sm text-muted">
                          No matching fixtures found.
                        </li>
                      ) : (
                        filteredResults.map((match) => (
                          <li key={match.id}>
                            <Link
                              href={`/matches/${match.id}/seats`}
                              onClick={() => setSearchOpen(false)}
                              className="flex min-h-[44px] items-center justify-between gap-3 rounded-[4px] px-2 py-3 text-sm transition-colors hover:bg-ink/5"
                            >
                              <div className="min-w-0">
                                <p className="truncate font-medium text-ink">
                                  {match.homeTeam.name} v {match.awayTeam.name}
                                </p>
                                <p className="truncate text-xs text-muted">
                                  {match.league.name} &middot;{" "}
                                  {match.venue.name}
                                </p>
                              </div>
                              <span className="shrink-0 text-xs font-medium text-muted tabular-nums">
                                {match.status === "live"
                                  ? `${match.liveMinute ?? 0}'`
                                  : match.kickoffLabel}
                              </span>
                            </Link>
                          </li>
                        ))
                      )}
                    </ul>
                  </m.div>
                </m.div>
              )}
            </AnimatePresence>

            {/* Sign In Modal */}
            <AnimatePresence>
              {signInOpen && (
                <m.div
                  key="signin-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-50 flex items-center justify-center bg-ink/35 px-4 backdrop-blur-md"
                  onClick={() => setSignInOpen(false)}
                >
                  <m.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="signin-modal-title"
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-md rounded-[8px] border border-hairline bg-paper p-6 shadow-2xl"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h2
                        id="signin-modal-title"
                        className="font-serif text-3xl text-ink"
                      >
                        Sign in to Seat<span className="italic">Sight</span>
                      </h2>
                      <button
                        type="button"
                        onClick={() => setSignInOpen(false)}
                        aria-label="Close sign in"
                        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-hairline text-sm text-ink hover:border-ink"
                      >
                        &times;
                      </button>
                    </div>

                    {signInSubmitted ? (
                      <div className="mt-5 rounded-[8px] border border-hairline p-4 text-sm text-ink">
                        <p className="font-medium">Authentication preview</p>
                        <p className="mt-1 text-muted">
                          Full sign-in and ticket passes will be connected in
                          Phase 5.
                        </p>
                      </div>
                    ) : (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          setSignInSubmitted(true);
                        }}
                        className="mt-5 space-y-4"
                      >
                        <div>
                          <label
                            htmlFor="signin-email"
                            className="block text-xs font-semibold uppercase tracking-[0.06em] text-muted"
                          >
                            Email address
                          </label>
                          <input
                            id="signin-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="supporter@example.com"
                            className="mt-1.5 min-h-[44px] w-full rounded-[8px] border border-hairline bg-paper px-3.5 text-sm text-ink placeholder:text-muted"
                          />
                        </div>
                        <button
                          type="submit"
                          className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                        >
                          Continue
                        </button>
                      </form>
                    )}
                  </m.div>
                </m.div>
              )}
            </AnimatePresence>
          </>,
          document.body
        )}
    </>
  );
}
