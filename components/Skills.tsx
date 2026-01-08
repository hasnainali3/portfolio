"use client";

import { skills } from "@/data/data";
import { Code, Settings, Users } from "lucide-react";

const skillCategories = [
  {
    title: "Core",
    icon: <Code className="w-5 h-5" />,
    items: skills.core,
  },
  {
    title: "Engineering",
    icon: <Settings className="w-5 h-5" />,
    items: skills.engineering,
  },
  {
    title: "Product",
    icon: <Users className="w-5 h-5" />,
    items: skills.product,
  },
];

export default function Skills() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Skills & Expertise
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technologies and practices I use to build great products.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center text-teal-500">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-3">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Toolbox strip */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">Daily tools</p>
          <div className="flex flex-wrap justify-center gap-4">
            {["VS Code", "Figma", "GitHub", "Linear", "Notion", "Slack"].map(
              (tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 bg-muted/50 rounded-lg text-sm text-muted-foreground border border-border hover:border-teal-500/50 transition-colors"
                >
                  {tool}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
