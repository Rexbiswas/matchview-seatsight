import Link from "next/link";
import { AnimatedArrow } from "@/components/programme/AnimatedArrow";
import { Header } from "@/components/programme/Header";
import { MobileNav } from "@/components/programme/MobileNav";
import { MOCK_VENUES } from "@/modules/fixtures";

export default function StadiumsComingSoonPage() {
  return (
    <>
      <Header activeNav="stadiums" />
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-10 pb-28 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <AnimatedArrow direction="left" />
          <span>Back to matches</span>
        </Link>

        <section
          aria-labelledby="stadiums-heading"
          className="mt-6 rounded-[8px] border border-hairline bg-paper p-6 sm:p-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-signal"
            />
            Coming Soon &middot; Phase 2
          </span>

          <h1
            id="stadiums-heading"
            className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl"
          >
            Stadiums &amp; <span className="italic">3D Venues</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Interactive 3D stadium bowls, sightline previews, and live block
            availability are currently in development. Explore the upcoming
            programme venues below.
          </p>

          <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
            {MOCK_VENUES.map((venue) => (
              <li
                key={venue.id}
                className="flex flex-wrap items-center justify-between gap-4 py-4"
              >
                <div>
                  <p className="font-serif text-2xl text-ink">{venue.name}</p>
                  <p className="text-xs text-muted">{venue.city}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-muted tabular-nums">
                    {venue.capacity
                      ? `${venue.capacity.toLocaleString()} seats`
                      : "Capacity TBA"}
                  </span>
                  <span className="rounded-full border border-hairline px-3 py-1 text-[11px] font-medium text-muted">
                    3D map soon
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <MobileNav activeRoute="venues" />
    </>
  );
}
