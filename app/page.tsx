import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-w-75 mx-20">
      <section className="text-center max-w-2xl mx-auto py-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Create CSS Gradients in Seconds
        </h1>

        <p className="text-zinc-600 mt-3">
          Design linear and radial gradients, fine-tune color stops, and copy
          production-ready CSS instantly.
        </p>

        <div className="mt-6 flex justify-center gap-3">
          <Button
            asChild
            className="px-5 py-2 bg-black text-white rounded-md text-sm"
          >
            <Link href={"/gradient-maker"}>Start Creating</Link>
          </Button>

          {/* <Button
              variant={"outline"}
              // onClick={() => copyText(result?.standard || "")}
              className="px-5 py-2 border rounded-md text-sm"
            >
              Copy Example
            </Button> */}
        </div>
      </section>
      <section>
        <div className="flex justify-center gap-6 text-xs text-zinc-500 mb-10">
          <span>No signup</span>
          <span>•</span>
          <span>Instant preview</span>
          <span>•</span>
          <span>Production-ready CSS</span>
        </div>
      </section>
      <section>
        <div className="max-w-4xl mx-auto mt-16 grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <h3 className="font-semibold">Real-time Preview</h3>
            <p className="text-zinc-600 mt-1">
              See changes instantly as you adjust colors and positions.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Full CSS Support</h3>
            <p className="text-zinc-600 mt-1">
              Get fallback, standard, and vendor-prefixed gradients.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Precise Control</h3>
            <p className="text-zinc-600 mt-1">
              Fine-tune angle, stops, and gradient type with ease.
            </p>
          </div>
        </div>
      </section>
      <section>
        <div className="max-w-3xl mx-auto mt-16 text-center">
          <h2 className="text-xl font-semibold">
            Built for developers and designers
          </h2>

          <p className="text-zinc-600 mt-2 text-sm">
            Whether you&apos;re prototyping UI, building landing pages, or
            polishing production styles, this tool removes the guesswork.
          </p>
        </div>
      </section>
    </main>
  );
}
