import TestScene from "@/components/three/TestScene";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-slate-950 px-6 py-16 text-slate-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          SeatSight
        </h1>
        <p className="mt-3 text-base text-slate-400">
          Football fixtures, live scores &amp; 3D stadium seat picker
        </p>
      </div>
      <TestScene />
    </main>
  );
}
