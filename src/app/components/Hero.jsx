"use client";
import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-indigo-50 dark:from-gray-950 dark:to-gray-900 px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* --- Left Text Content --- */}
        <div className="space-y-6 fade-in">
          <p className="text-sm font-medium text-indigo-600 tracking-wide uppercase">
            Mechanical Trainee @ ADE, DRDO
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
            Hi, I’m <span className="text-indigo-600">Ekta</span> — a Mechanical
            Engineer focused on CAD & FEA.
          </h1>

          <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed max-w-md">
            I specialize in 3D modelling, tolerance analysis, and structural
            simulations — transforming concepts into validated prototypes.
            Passionate about product design, manufacturing processes, and
            practical engineering solutions.
          </p>

          <div className="pt-4 flex gap-4">
            <a
              href="#projects"
              aria-label="View Projects"
              title="View Projects"
              className="btn btn-outline px-5 py-2.5 text-sm font-medium"
            >
              View Projects
            </a>
            <a
              href="mailto:selfektakumari@gmail.com"
              aria-label="Contact Ekta Kumari via Email"
              title="Contact Ekta Kumari via Email"
              className="btn btn-primary px-5 py-2.5 text-sm font-medium"
            >
              Contact
            </a>
          </div>
        </div>

        {/* --- Right Profile Visual --- */}
        <div className="flex justify-center md:justify-end fade-in">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-indigo-300 blur-3xl opacity-30"></div>
            <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-2xl flex items-center justify-center shadow-xl border border-white/20 dark:border-white/10 overflow-hidden transform transition-transform duration-500 hover:scale-[1.03]">
              <Image
                src="/profile.png"
                alt="Ekta Kumari Profile"
                fill
                priority
                sizes="(max-width: 768px) 13rem, 16rem"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
