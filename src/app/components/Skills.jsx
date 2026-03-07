"use client";
import React from "react";

export default function Skills() {
  const skills = [
    { name: "SolidWorks", level: "Advanced" },
    { name: "AutoCAD", level: "Intermediate" },
    { name: "ANSYS (FEA)", level: "Advanced" },
    { name: "CATIA", level: "Intermediate" },
    { name: "MATLAB", level: "Intermediate" },
    { name: "Python", level: "Beginner" },
    { name: "Manufacturing Processes", level: "Advanced" },
    { name: "Tolerance Analysis", level: "Intermediate" },
  ];

  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto text-gray-800 dark:text-gray-100"
    >
      {/* --- Section Header --- */}
      <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-gray-900 dark:text-white">
        Technical Skills
      </h2>

      {/* --- Skills Grid --- */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="card flex flex-col items-center justify-center text-center py-8 transition-transform hover:-translate-y-1 hover:shadow-lg bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700"
          >
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-800/40 mb-4 shadow-sm">
              <span className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
                {skill.name.charAt(0)}
              </span>
            </div>
            <h3 className="text-lg font-semibold mb-1 text-gray-900 dark:text-gray-100">{skill.name}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {skill.level}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
