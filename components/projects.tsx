"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, FolderOpen } from "lucide-react";
import {
  projects,
  projectCategories,
  type ProjectCategory,
} from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <Section id="projects">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          label="Projects"
          title="Selected work"
          description="Projects spanning analytics, automation, business strategy, and web development."
        />

        {/* Filter buttons */}
        <div className="mb-10 flex flex-wrap gap-2">
          {projectCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300",
                activeCategory === category
                  ? "bg-accent text-white shadow-glow"
                  : "border border-border text-muted hover:border-accent/50 hover:text-accent dark:border-border-dark dark:text-muted-light"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="group overflow-hidden rounded-2xl border border-border bg-white shadow-soft transition-shadow hover:shadow-soft-lg dark:border-border-dark dark:bg-surface-dark"
              >
                {/* Image placeholder */}
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-surface to-white dark:from-background-dark dark:to-surface-dark">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FolderOpen
                      size={48}
                      className="text-muted/30 dark:text-muted-light/30"
                    />
                  </div>
                  <div className="absolute left-4 top-4">
                    <Badge variant="accent">{project.category}</Badge>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-medium text-foreground dark:text-foreground-dark">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted dark:text-muted-light">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-6 flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="secondary" size="sm">
                        <Github size={16} />
                        GitHub
                      </Button>
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="sm">
                        <ExternalLink size={16} />
                        Live Demo
                      </Button>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </Section>
  );
}
