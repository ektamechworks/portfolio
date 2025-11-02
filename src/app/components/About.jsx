"use client";
import React from "react";

export default function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto text-gray-800 dark:text-gray-100"
    >
      {/* --- Section Heading --- */}
      <h2 className="text-3xl sm:text-4xl font-bold text-left mb-12 text-gray-900">
        About Me
      </h2>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* --- Text Side --- */}
        <div>
          <p className="text-base leading-relaxed mb-4 text-gray-900">
            I’m <span className="font-semibold text-indigo-600">Ekta Kumari</span>, a
            passionate <span className="font-medium">Mechanical Engineer</span>{" "}
            currently working as a Trainee at{" "}
            <span className="text-indigo-600">ADE, DRDO</span>. My expertise lies
            in product design, CAD modelling, and structural simulations using
            advanced FEA tools.
          </p>

          <p className="text-base leading-relaxed mb-6 text-gray-900">
            I love transforming innovative ideas into practical, manufacturable
            solutions. My work focuses on precision design, 3D modelling, and
            validation to ensure real-world performance and reliability.
          </p>

          <a
            href="/resume.pdf"
            target="_blank"
            className="inline-block px-5 py-2.5 text-sm font-medium rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-colors duration-200"
          >
            Download Resume
          </a>
        </div>

        {/* --- Image Side --- */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-indigo-300 blur-3xl opacity-40"></div>
            <img
              src="/profile.jpg"
              alt="Ekta Kumari"
              className="relative w-56 h-56 md:w-64 md:h-64 object-cover rounded-2xl shadow-lg border border-white/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
