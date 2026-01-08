"use client";

import { useEffect, useState } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { navItems, profile } from "@/data/data";
import {
  Home,
  Briefcase,
  FolderOpen,
  User,
  Mail,
  Linkedin,
  Github,
  Download,
  ExternalLink,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  home: <Home className="w-4 h-4 mr-2" />,
  projects: <FolderOpen className="w-4 h-4 mr-2" />,
  experience: <Briefcase className="w-4 h-4 mr-2" />,
  about: <User className="w-4 h-4 mr-2" />,
  contact: <Mail className="w-4 h-4 mr-2" />,
};

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const handleNavigate = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(href, "_blank");
    }
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        
        <CommandGroup heading="Navigation">
          {navItems.map((item) => (
            <CommandItem
              key={item.href}
              onSelect={() => handleNavigate(item.href)}
            >
              {iconMap[item.href.replace("#", "")] || <Home className="w-4 h-4 mr-2" />}
              <span>{item.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Links">
          <CommandItem onSelect={() => handleNavigate(`mailto:${profile.links.email}`)}>
            <Mail className="w-4 h-4 mr-2" />
            <span>Send Email</span>
          </CommandItem>
          <CommandItem onSelect={() => handleNavigate(profile.links.linkedin)}>
            <Linkedin className="w-4 h-4 mr-2" />
            <span>LinkedIn</span>
            <ExternalLink className="w-3 h-3 ml-auto text-muted-foreground" />
          </CommandItem>
          <CommandItem onSelect={() => handleNavigate(profile.links.github)}>
            <Github className="w-4 h-4 mr-2" />
            <span>GitHub</span>
            <ExternalLink className="w-3 h-3 ml-auto text-muted-foreground" />
          </CommandItem>
          <CommandItem onSelect={() => handleNavigate("/cv.pdf")}>
            <Download className="w-4 h-4 mr-2" />
            <span>Download CV</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
