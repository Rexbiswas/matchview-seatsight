import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import { MotionProvider } from "@/components/programme/MotionProvider";
import { clientEnv } from "@/lib/env/client";
import "@/lib/env/server";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const interTight = Inter_Tight({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(clientEnv.NEXT_PUBLIC_APP_URL),
  title: "SeatSight — Matchday Programme & 3D Stadium Seat Picker",
  description:
    "Editorial football fixtures, live match timelines, and interactive 3D stadium seat selection.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${interTight.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink font-sans flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
