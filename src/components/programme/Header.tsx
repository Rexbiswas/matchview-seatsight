import Link from "next/link";
import { MOCK_MATCHES, type StatusFilter } from "@/modules/fixtures";
import { EditorialNavLink } from "./EditorialNavLink";
import { InteractiveActions } from "./InteractiveActions";

export type HeaderNavKey = "matches" | "live" | "stadiums" | "tickets";

interface HeaderProps {
  activeFilter?: StatusFilter;
  activeNav?: HeaderNavKey;
}

export function Header({ activeFilter = "all", activeNav }: HeaderProps) {
  const resolvedActive: HeaderNavKey =
    activeNav ?? (activeFilter === "live" ? "live" : "matches");

  return (
    <header
      data-hero-intro
      className="sticky top-0 z-30 w-full border-b border-hairline bg-paper/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center font-serif text-[clamp(1.375rem,2.4vw,1.75rem)] tracking-tight text-ink"
          >
            Seat<span className="italic">Sight</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex"
          >
            <EditorialNavLink
              href="/"
              label="Matches"
              active={resolvedActive === "matches"}
              underlineId="header-nav-underline"
            />
            <EditorialNavLink
              href="/?status=live"
              label="Live"
              active={resolvedActive === "live"}
              underlineId="header-nav-underline"
            />
            <EditorialNavLink
              href="/stadiums"
              label="Stadiums"
              active={resolvedActive === "stadiums"}
              underlineId="header-nav-underline"
            />
            <EditorialNavLink
              href="/tickets"
              label="Tickets"
              active={resolvedActive === "tickets"}
              underlineId="header-nav-underline"
            />
          </nav>
        </div>

        <InteractiveActions matches={MOCK_MATCHES} />
      </div>
    </header>
  );
}
