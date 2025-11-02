"use client";
import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 mt-20 py-10 fade-in">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-gray-700 dark:text-gray-700">
        {/* --- Left: Name & Tagline --- */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-700">
          </h3>
          <p className="text-sm opacity-80">
            Ekta Kumari | Mechanical Engineer | CAD • FEA • Product Design
          </p>
        </div>

        {/* --- Center: Social Links --- */}
        <div className="flex gap-5 justify-center">
          <a
            href="https://github.com/ektamechworks"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:selfektakumari@gmail.com"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>

        {/* --- Right: Copyright --- */}
        <p className="text-sm text-gray-500 dark:text-gray-500 text-center md:text-right">
          © {new Date().getFullYear()} Ekta Kumari. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
