import Link from "next/link";
import { AnimatedArrow } from "@/components/programme/AnimatedArrow";
import { AuthForm } from "@/components/programme/AuthForm";

export default function SignInPage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[1200px] flex-col px-4 py-2 sm:px-6 sm:py-4 lg:px-8">
      <div className="shrink-0">
        <Link
          href="/"
          className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <AnimatedArrow direction="left" />
          <span>Back to matches</span>
        </Link>
      </div>

      <div className="my-auto flex w-full justify-center py-2">
        <AuthForm />
      </div>
    </main>
  );
}
