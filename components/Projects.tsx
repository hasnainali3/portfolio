"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/data";
import { ExternalLink } from "lucide-react";
import Image from 'next/image';
import { useState } from "react";

const categories = [
  { id: "all", label: "All" },
  { id: "mobile", label: "Mobile" },
  { id: "web", label: "Web" },
  { id: "oss", label: "OSS" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = projects.filter(
    (p) => activeCategory === "all" || p.category === activeCategory
  );

  const featuredProject = projects.find((p) => p.featured);
  const regularProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Work
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects I've built, led, or contributed to. Focus on impact,
            performance, and user experience.
          </p>
        </div>

        {/* Filter tabs */}
        {/* <div className="flex justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat.id)}
              className={
                activeCategory === cat.id 
                  ? "bg-teal-500 hover:bg-teal-600 text-white" 
                  : "border-border hover:bg-muted"
              }
            >
              {cat.label}
            </Button>
          ))}
        </div> */}

        {/* Featured Project */}
        {featuredProject && (activeCategory === "all" || activeCategory === featuredProject.category) && (
          <div className="mb-12">
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Project Preview */}
                <div className="relative aspect-video bg-gradient-to-br from-teal-500/10 to-cyan-500/10 rounded-xl overflow-hidden flex items-center justify-center border border-border">
                  <div className="text-center p-4">
                    <div className="w-40 h-40 mx-auto mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                      <Image src={featuredProject.image} alt="project-icon" />
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-teal-500/10 text-teal-500">
                      Featured
                    </Badge>
                    <span className="text-sm text-muted-foreground">{featuredProject.category}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {featuredProject.title}
                  </h3>
                  <p className="text-muted-foreground">{featuredProject.description}</p>

                  <ul className="space-y-2">
                    {featuredProject.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-teal-500 mt-1">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {featuredProject.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    {featuredProject.links.live && (
                      <Button asChild size="sm" className="bg-teal-500 hover:bg-teal-600">
                        <a href={featuredProject.links.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Project
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {regularProjects.map((project) => (
            <div
              key={project.id}
              className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Mini preview */}
              <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 rounded-lg mb-4 overflow-hidden flex items-center justify-center border border-border">
                <div className="rounded-lg overflow-hidden bg-gradient-to-br from-teal-500/50 to-cyan-500/50 flex items-center justify-center">
                  <Image src={project.image} alt="project-icon" width={60} />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-teal-500 transition-colors">
                    {project.title}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {project.category}
                  </Badge>
                </div>

                <p className="text-sm font-semibold text-muted-foreground">{project.description}</p>

                <ul className="space-y-1">
                  {project.highlights.slice(0, 5).map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="text-teal-500 mt-0.5">•</span>
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  {project.links.live && (
                    <Button asChild variant="ghost" size="sm">
                      <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Live
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
