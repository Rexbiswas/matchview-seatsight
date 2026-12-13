import Link from "next/link";
import { MOCK_MATCHES, type StatusFilter } from "@/modules/fixtures";
import { EditorialNavLink } from "./EditorialNavLink";
import { InteractiveActions } from "./InteractiveActions";

interface HeaderProps {
  activeFilter?: StatusFilter;
}

export function Header({ activeFilter = "all" }: HeaderProps) {
  const isLive = activeFilter === "live";

  return (
    <header
      data-hero-intro
      className="sticky top-0 z-30 w-full border-b border-hairline bg-paper/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center font-serif text-2xl tracking-tight text-ink sm:text-[28px]"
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
              active={!isLive}
              underlineId="header-nav-underline"
            />
            <EditorialNavLink
              href="/?status=live"
              label="Live"
              active={isLive}
              underlineId="header-nav-underline"
            />
            <EditorialNavLink
              href="/#stadium-preview"
              label="Stadiums"
              underlineId="header-nav-underline"
            />
            <EditorialNavLink
              href="/#match-list"
              label="Tickets"
              underlineId="header-nav-underline"
            />
          </nav>
        </div>

        <InteractiveActions matches={MOCK_MATCHES} />
      </div>
    </header>
  );
}
