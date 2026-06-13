import Header from "@/components/Header";

export default function Home() {
  return (
    <div className="w-full max-w-292.5 mx-auto space-y-10 lg:space-y-16">
      <Header />
      <main className="space-y-8">
        <div className="flex max-sm:flex-col max-sm:justify-center justify-between items-center gap-6">
          <h1 className="text-preset-1">Extensions</h1>
          <ul className="flex gap-3">

          </ul>
        </div>
      </main>
    </div>
  );
}
