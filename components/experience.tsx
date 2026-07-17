"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experiences } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";

export function Experience() {
  return (
    <Section id="experience">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          label="Experience"
          title="Professional journey"
          description="Building expertise at the intersection of technology and quality."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-0 hidden h-full w-px bg-border dark:bg-border-dark md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company + exp.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex gap-6 md:gap-8"
              >
                {/* Timeline dot */}
                <div className="relative z-10 hidden shrink-0 md:flex">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent bg-white dark:bg-background-dark">
                    <Briefcase size={16} className="text-accent" />
                  </div>
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 rounded-2xl border border-border bg-white p-6 shadow-soft transition-shadow hover:shadow-soft-lg dark:border-border-dark dark:bg-surface-dark"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-medium text-foreground dark:text-foreground-dark">
                        {exp.role}
                      </h3>
                      <p className="text-accent">{exp.company}</p>
                    </div>
                    <span className="rounded-lg bg-surface px-3 py-1 text-sm text-muted dark:bg-background-dark dark:text-muted-light">
                      {exp.duration}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted dark:text-muted-light">
                    {exp.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="accent">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
