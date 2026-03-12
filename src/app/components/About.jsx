"use client";
import React from "react";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto text-gray-800 dark:text-gray-100"
    >
      {/* --- Section Heading --- */}
      <h2 className="text-3xl sm:text-4xl font-bold text-left mb-12 text-gray-900 dark:text-white">
        About Me
      </h2>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* --- Text Side --- */}
        <div>
          <p className="text-base leading-relaxed mb-4 text-gray-900 dark:text-gray-300">
            I’m <span className="font-semibold text-indigo-600 dark:text-indigo-400">Ekta Kumari</span>, a
            passionate <span className="font-medium">Mechanical Engineer</span>{" "}
            currently working as a Trainee at{" "}
            <span className="text-indigo-600 dark:text-indigo-400">ADE, DRDO</span>. My expertise lies
            in product design, CAD modelling, and structural simulations using
            advanced FEA tools.
          </p>

          <p className="text-base leading-relaxed mb-6 text-gray-900 dark:text-gray-300">
            I love transforming innovative ideas into practical, manufacturable
            solutions. My work focuses on precision design, 3D modelling, and
            validation to ensure real-world performance and reliability.
          </p>

          <a
            href="/resumeekta.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download Resume of Ekta Kumari"
            title="Download Resume of Ekta Kumari"
            className="inline-flex items-center px-5 py-2.5 text-sm font-medium rounded-md border text-indigo-600 border-indigo-600 hover:bg-indigo-600 hover:text-white dark:text-indigo-400 dark:border-indigo-400 dark:hover:bg-indigo-600 dark:hover:text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            Download Resume
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </a>
        </div>

        {/* --- Image Side --- */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-indigo-300 blur-3xl opacity-40"></div>
            <Image
              src="/profile.png"
              alt="Ekta Kumari Profile"
              width={256}
              height={256}
              className="relative w-56 h-56 md:w-64 md:h-64 object-cover rounded-2xl shadow-lg border border-white/10 transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
