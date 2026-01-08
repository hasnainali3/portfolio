"use client";

import { profile } from "@/data/data";
import { Button } from "@/components/ui/button";
import { Code, Target, MapPin, Sparkles } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  code: <Code className="w-4 h-4" />,
  target: <Target className="w-4 h-4" />,
  mapPin: <MapPin className="w-4 h-4" />,
  sparkles: <Sparkles className="w-4 h-4" />,
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated gradient blob */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-teal-400/30 to-cyan-400/30 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 rounded-full blur-3xl animate-blob animation-delay-2000" />

      <div className="container mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-teal-500 font-medium">Hi, I'm {profile.name}</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                {profile.headline}
                <span className="relative inline-block ml-2">
                  <span className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-teal-500/50 to-cyan-500/50 -skew-x-12 animate-pulse" />
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                {profile.summary}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-teal-500 hover:bg-teal-600 text-white"
              >
                <a href="#projects">View Projects</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#contact">Contact Me</a>
              </Button>
            </div>

            {/* Credibility badges */}
            <div className="flex flex-wrap gap-4 pt-4">
              {profile.badges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full"
                >
                  {iconMap[badge.icon]}
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Profile Card */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -inset-4 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-3xl blur-2xl" />
              
              <div className="relative bg-card border border-border rounded-2xl p-8 shadow-xl">
                {/* Avatar/Initials */}
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-4xl font-bold text-white">
                  {profile.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>

                <div className="text-center space-y-2">
                  <h2 className="text-xl font-semibold text-foreground">
                    {profile.name}
                  </h2>
                  <p className="text-teal-500 font-medium">{profile.role}</p>
                  <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {profile.location}
                  </p>
                </div>

                {/* Quick stats */}
                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-border">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-foreground">7+</p>
                    <p className="text-xs text-muted-foreground">Years Exp</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-foreground">5+</p>
                    <p className="text-xs text-muted-foreground">Projects</p>
                  </div>
                  {/* <div className="text-center">
                    <p className="text-2xl font-bold text-foreground">2M+</p>
                    <p className="text-xs text-muted-foreground">Users</p>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-teal-500 rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  );
}
