"use client";
import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "Drone Propulsion Analysis",
      description:
        "Designed and simulated drone propeller performance using ANSYS Fluent and SolidWorks to optimize thrust-to-weight ratio.",
      tech: ["SolidWorks", "ANSYS", "MATLAB"],
      link: "#",
    },
    {
      title: "3D CAD Modelling – Gear Assembly",
      description:
        "Developed detailed CAD models of gear assemblies with tolerance analysis and motion study for mechanical precision.",
      tech: ["AutoCAD", "SolidWorks"],
      link: "#",
    },
    {
      title: "FEA Structural Simulation",
      description:
        "Performed static and modal analysis of mechanical components to evaluate stress distribution and deformation behavior.",
      tech: ["ANSYS", "FEA"],
      link: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-16 text-gray-800 dark:text-gray-100"
    >
      {/* --- Section Heading --- */}
      <h2 className="text-3xl sm:text-4xl font-bold text-left mb-12 text-gray-900 dark:text-white">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <article
            key={index}
            className="flex flex-col bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700"
          >
            <h3 className="text-xl font-semibold mb-2 text-indigo-600 dark:text-indigo-400">
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed mb-4 text-gray-700 dark:text-gray-300">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-4">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View details for ${project.title}`}
                title={`View details for ${project.title}`}
                className="inline-flex items-center text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors group"
              >
                View Details
                <span className="ml-1 transform group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
