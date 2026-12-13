import Link from "next/link";
import { Suspense } from "react";
import { AnimatedArrow } from "@/components/programme/AnimatedArrow";
import { Header } from "@/components/programme/Header";
import { MobileNav } from "@/components/programme/MobileNav";
import { getMockMatchById } from "@/modules/fixtures";

interface SeatPickerContentProps {
  params: Promise<{ id: string }>;
}

async function SeatPickerContent({ params }: SeatPickerContentProps) {
  const { id } = await params;
  const numericId = Number(id);
  const match = Number.isInteger(numericId)
    ? getMockMatchById(numericId)
    : null;

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-10 pb-28 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <AnimatedArrow direction="left" />
          <span>Back to matches</span>
        </Link>

        <section
          aria-labelledby="seat-picker-heading"
          className="mt-6 rounded-[8px] border border-hairline bg-paper p-6 sm:p-10"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
            Phase 2 &middot; 3D Stadium Seat Picker
          </p>
          <h1
            id="seat-picker-heading"
            className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl"
          >
            {match
              ? `${match.homeTeam.name} vs ${match.awayTeam.name}`
              : `Match #${id}`}
          </h1>
          <p className="mt-3 text-sm text-muted">
            {match
              ? `${match.venue.name}, ${match.venue.city} · ${match.league.name}`
              : "Interactive 3D seat selection will be available here in Phase 2."}
          </p>

          <div className="mt-8 flex min-h-[260px] items-center justify-center rounded-[8px] border border-dashed border-hairline text-sm text-muted">
            3D stadium seat map placeholder (coming in Phase 2)
          </div>
        </section>
      </main>
      <MobileNav />
    </>
  );
}

export default function MatchSeatsPage(props: PageProps<"/matches/[id]/seats">) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-paper px-6 py-12 text-sm text-muted">
          Loading stadium seats...
        </div>
      }
    >
      <SeatPickerContent params={props.params} />
    </Suspense>
  );
}
