"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Linkedin, Github, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Placeholder — wire to Formspree, Resend, or similar in production
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <Section id="contact">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          label="Contact"
          title="Let's connect"
          description="Open to opportunities in product management, business analytics, and consulting."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Contact info */}
          <div>
            <p className="text-lg leading-relaxed text-muted dark:text-muted-light">
              Whether you&apos;re a recruiter, collaborator, or fellow enthusiast —
              I&apos;d love to hear from you. Reach out and let&apos;s explore how we
              can work together.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={siteConfig.links.email}
                className="flex items-center gap-3 text-muted transition-colors hover:text-accent dark:text-muted-light"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Mail size={18} />
                </div>
                rohinimenon16@gmail.com
              </a>
              <div className="flex items-center gap-3 text-muted dark:text-muted-light">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <MapPin size={18} />
                </div>
                Chennai, India
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              {[
                { icon: Linkedin, href: siteConfig.links.linkedin, label: "LinkedIn" },
                { icon: Github, href: siteConfig.links.github, label: "GitHub" },
                { icon: Mail, href: siteConfig.links.email, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-muted transition-all hover:border-accent hover:text-accent dark:border-border-dark dark:text-muted-light"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-border bg-white p-8 shadow-soft dark:border-border-dark dark:bg-surface-dark"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-foreground dark:text-foreground-dark"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent dark:border-border-dark dark:bg-background-dark dark:text-foreground-dark"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-foreground dark:text-foreground-dark"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent dark:border-border-dark dark:bg-background-dark dark:text-foreground-dark"
                  placeholder="johndoe@gmail.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-foreground dark:text-foreground-dark"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent dark:border-border-dark dark:bg-background-dark dark:text-foreground-dark"
                  placeholder="Tell me about the opportunity..."
                />
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="mt-6 w-full">
              <Send size={18} />
              {submitted ? "Message Sent!" : "Send Message"}
            </Button>
          </motion.form>
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8 dark:border-border-dark">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-muted dark:text-muted-light">
          © {new Date().getFullYear()} Rohini. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
