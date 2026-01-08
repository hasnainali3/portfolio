"use client";

import { useState } from "react";
import { profile } from "@/data/data";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, Calendar, Copy, Check } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
      toast.success("Email copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy email");
    }
  };

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Let's Connect
          </h2>
          <p className="text-muted-foreground mb-8">
            Interested in working together or just want to say hi? I'd love to hear from
            you.
          </p>

          {/* Contact card */}
          <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
            <p className="text-sm text-muted-foreground mb-6">
              Best way to reach me:{" "}
              <span className="text-foreground font-medium">email</span>. I typically
              respond within 24-48 hours.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <Button
                asChild
                size="lg"
                className="bg-teal-500 hover:bg-teal-600 text-white"
              >
                <a href={`mailto:${profile.links.email}`}>
                  <Mail className="w-5 h-5 mr-2" />
                  Send Email
                </a>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleCopyEmail}
                className="group"
              >
                {copied ? (
                  <>
                    <Check className="w-5 h-5 mr-2 text-green-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5 mr-2" />
                    Copy Email
                  </>
                )}
              </Button>

              <Button asChild variant="outline" size="lg">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-5 h-5 mr-2" />
                  LinkedIn
                </a>
              </Button>

              <Button asChild variant="outline" size="lg">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-5 h-5 mr-2" />
                  GitHub
                </a>
              </Button>
            </div>

            {/* Optional Calendly */}
            <div className="mt-6 pt-6 border-t border-border">
              <Button asChild variant="ghost" className="text-muted-foreground">
                <a
                  href={profile.links.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule a call
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
