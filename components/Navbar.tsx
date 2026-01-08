"use client";

import { useState, useEffect } from "react";
import { navItems, profile } from "@/data/data";
import { Download, Command } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  onOpenCommand: () => void;
}

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(currentProgress);

      // Determine active section
      const sections = navItems.map((item) => item.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      {/* Scroll Progress Bar */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav className="container mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#home"
          className="font-semibold text-lg text-foreground hover:text-teal-500 transition-colors"
        >
          {profile.name.split(" ")[0]}
          <span className="text-teal-500">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-teal-500 ${
                activeSection === item.href.replace("#", "")
                  ? "text-teal-500"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onOpenCommand}
            className="hidden sm:flex items-center gap-2 text-muted-foreground"
          >
            <Command className="w-4 h-4" />
            <kbd className="text-xs bg-muted px-1.5 py-0.5 rounded">⌘K</kbd>
          </Button>
          <Button asChild size="sm" className="bg-teal-500 hover:bg-teal-600 text-white">
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">
              <Download className="w-4 h-4 mr-2" />
              Download CV
            </a>
          </Button>
        </div>
      </nav>
    </header>
  );
}
