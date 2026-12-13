"use client";

import Image from "next/image";
import Link from "next/link";
import type { MockMatch } from "@/modules/fixtures";
import stadiumHeroImg from "../../../public/images/stadium-hero.jpg";
import { AnimatedArrow } from "./AnimatedArrow";
import { formatConvertedPrice } from "./currency";
import { useCurrency } from "./CurrencyProvider";
import { LiveDot } from "./LiveDot";

interface StadiumPreviewProps {
  match: MockMatch;
}

export function StadiumPreview({ match }: StadiumPreviewProps) {
  const { currency, cycleCurrency } = useCurrency();
  const baseEur = match.startingPriceEur ?? 55;
  const priceLabel = formatConvertedPrice(baseEur, currency);

  return (
    <div
      id="stadium-preview"
      data-hero-intro
      className="hidden md:flex md:flex-col"
    >
      <section
        aria-label="Stadium preview"
        className="relative min-h-[380px] flex-1 overflow-hidden rounded-[8px] border border-hairline bg-[#DDD7CA]"
      >
        <Image
          src={stadiumHeroImg}
          alt={`Aerial view of ${match.venue.name} seating bowl and pitch`}
          fill
          sizes="(min-width: 1200px) 568px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
          priority
        />

        {/* Top-left venue & kickoff chip */}
        <div className="absolute left-4 top-4 rounded-full border border-white/60 bg-paper/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink shadow-[0_8px_24px_rgba(17,17,16,0.14),inset_0_1px_1px_rgba(255,255,255,0.75)] ring-1 ring-ink/10 backdrop-blur-xl backdrop-saturate-150">
          {match.venue.name} &middot; SAT 23 MAY &middot; {match.kickoffLabel}
        </div>

        {/* Floating block marker chip */}
        <div className="absolute left-1/2 top-[22%] -translate-x-1/2 rounded-full border border-white/60 bg-paper/70 px-3.5 py-1.5 text-xs font-medium text-ink shadow-[0_8px_24px_rgba(17,17,16,0.16),inset_0_1px_1px_rgba(255,255,255,0.75)] ring-1 ring-ink/10 backdrop-blur-xl backdrop-saturate-150">
          <span className="inline-flex items-center gap-2 tabular-nums">
            <LiveDot />
            Block 107 &middot; 372 left
          </span>
        </div>

        {/* Bottom seat CTA bar with clickable currency converter */}
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-full border border-white/60 bg-paper/68 p-2 pl-5 shadow-[0_12px_32px_rgba(17,17,16,0.18),inset_0_1px_1px_rgba(255,255,255,0.75)] ring-1 ring-ink/10 backdrop-blur-xl backdrop-saturate-150">
          <button
            type="button"
            onClick={cycleCurrency}
            title="Click to convert currency"
            className="min-h-[44px] cursor-pointer text-left leading-tight transition-opacity hover:opacity-75"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
              Seats from ({currency})
            </p>
            <p className="text-xl font-semibold text-ink tabular-nums">
              {priceLabel}
            </p>
          </button>

          <Link
            href={`/matches/${match.id}/seats`}
            className="group inline-flex min-h-[44px] items-center gap-3 rounded-full bg-ink pl-5 pr-2 text-sm font-medium text-paper transition-opacity hover:opacity-95"
          >
            <span>Choose your seat</span>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-signal font-semibold text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-active:scale-95"
            >
              <AnimatedArrow />
            </span>
          </Link>
        </div>
      </section>

      <p className="mt-2 text-right text-[11px] text-muted">
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-hairline underline-offset-2 hover:text-ink"
        >
          Stadium model: Amsterdam ArenA by jungle_jim, CC BY 4.0, modified
        </a>
      </p>
    </div>
  );
}
