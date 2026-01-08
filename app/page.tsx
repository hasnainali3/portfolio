"use client";

import About from "@/components/About";
import CommandPalette from "@/components/CommandPalette";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { useState } from "react";
import { Toaster } from "sonner";

export default function Home() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <>
      <Toaster position="bottom-right" />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <main className="scroll-smooth">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
