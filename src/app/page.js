import About from "./components/About";
import Skills from "./components/Skills";
import Hero from "./components/Hero";
import Projects from "./components/ProjectCard";
import ContactForm from "./components/ContactForm";
import React from "react";


export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ContactForm />


      {/* Additional sections like Projects and Contact can be added here in the future */}
    </main>
  );
}
