import { Suspense } from "react";
import { Header } from "@/components/programme/Header";
import { HomeSmoothScroll } from "@/components/programme/HomeSmoothScroll";
import { LiveProgramme } from "@/components/programme/LiveProgramme";
import { MobileNav } from "@/components/programme/MobileNav";
import { MOCK_MATCHES, normalizeStatusFilter } from "@/modules/fixtures";

interface HomeContentProps {
  searchParams: Promise<{ status?: string | string[] }>;
}

async function HomeContent({ searchParams }: HomeContentProps) {
  const resolvedParams = await searchParams;
  const activeFilter = normalizeStatusFilter(resolvedParams.status);

  return (
    <HomeSmoothScroll>
      <Header activeFilter={activeFilter} />
      <LiveProgramme
        initialMatches={MOCK_MATCHES}
        activeFilter={activeFilter}
      />
      <MobileNav activeFilter={activeFilter} />
    </HomeSmoothScroll>
  );
}

export default function Home(props: PageProps<"/">) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-paper px-6 py-12 text-sm text-muted">
          Loading matchday programme...
        </div>
      }
    >
      <HomeContent searchParams={props.searchParams} />
    </Suspense>
  );
}
