"use client";
import React from "react";

export default function Hero() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <p className="text-sm text-indigo-600 font-medium">
          Mechanical Trainee @ ADE, DRDO
        </p>
        <h2 className="text-3xl font-semibold mt-2">
          Hi, I'm Ekta — a Mechanical Engineer focused on CAD & FEA
        </h2>
        <p className="mt-4 text-sm leading-relaxed">
          I work on 3D modelling, tolerance analysis, and structural simulations
          to turn concepts into validated prototypes. Passionate about product
          design, manufacturing processes and practical engineering solutions.
        </p>

        <div className="mt-6 flex gap-3">
          <a href="/projects" className="px-4 py-2 rounded-md border text-sm">
            View Projects
          </a>
          <a
            href="mailto:selfektakumari@gmail.com"
            className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm"
          >
            Contact
          </a>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="w-48 h-48 rounded-2xl bg-gradient from-indigo-100 to-indigo-300 dark:from-indigo-700 dark:to-indigo-900 flex items-center justify-center shadow-lg">
          <span className="uppercase text-lg tracking-wide">EK</span>
        </div>
      </div>
    </section>
  );
}
