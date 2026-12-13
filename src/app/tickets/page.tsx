import Link from "next/link";
import { AnimatedArrow } from "@/components/programme/AnimatedArrow";
import { Header } from "@/components/programme/Header";
import { MobileNav } from "@/components/programme/MobileNav";

export default function TicketsComingSoonPage() {
  return (
    <>
      <Header activeNav="tickets" />
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-10 pb-28 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <AnimatedArrow direction="left" />
          <span>Back to matches</span>
        </Link>

        <section
          aria-labelledby="tickets-heading"
          className="mt-6 rounded-[8px] border border-hairline bg-paper p-6 sm:p-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-signal"
            />
            Coming Soon &middot; Phases 3 &amp; 4
          </span>

          <h1
            id="tickets-heading"
            className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl"
          >
            Matchday <span className="italic">Tickets &amp; Passes</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Digital matchday passes, QR turnstile verification, and your
            upcoming seat reservations will appear here once booking and
            checkout go live.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-[8px] border border-hairline p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                01 &middot; Hold
              </p>
              <p className="mt-2 font-serif text-2xl text-ink">
                Real-time seat lock
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Reserve seats directly from the 3D bowl with a timed checkout
                hold.
              </p>
            </div>
            <div className="rounded-[8px] border border-hairline p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                02 &middot; Checkout
              </p>
              <p className="mt-2 font-serif text-2xl text-ink">
                Instant confirmation
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Secure payment processing with immediate seat allocation.
              </p>
            </div>
            <div className="rounded-[8px] border border-hairline p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                03 &middot; Entry
              </p>
              <p className="mt-2 font-serif text-2xl text-ink">
                Digital QR pass
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                View block, row, and gate details ready for matchday entry.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/"
              className="group inline-flex min-h-[44px] items-center gap-3 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              <span>Browse today&apos;s fixtures</span>
              <AnimatedArrow />
            </Link>
          </div>
        </section>
      </main>
      <MobileNav activeRoute="tickets" />
    </>
  );
}
