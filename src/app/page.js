import About from "./components/About";
import Skills from "./components/Skills";
import Hero from "./components/Hero";
import Projects from "./components/ProjectCard";
import React from "react";


export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />


{/* Additional sections like Projects and Contact can be added here in the future
      1️⃣ Hero (Home)
2️⃣ About Me
3️⃣ Skills / Tools
4️⃣ Projects
5️⃣ Experience / Internship
6️⃣ Contact / Footer*/}
    </>
  );
}
