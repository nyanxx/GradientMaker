import React from "react";
import GradientMaker from "./components/GradientMaker";

export default function GradientMakerPage() {
  return (
    <section className="mt-8 mx-4 md:mx-20 xl:mx-26">
      <h1 className="text-4xl font-bold mb-4">Gradient Maker</h1>
      <p className="text-zinc-700 font-semibold">
        Create, preview, and export CSS gradients instantly.
      </p>
      <GradientMaker />
    </section>
  );
}
