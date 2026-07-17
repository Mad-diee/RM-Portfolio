"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { education } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";

export function Education() {
  return (
    <Section id="education" className="bg-surface/50 dark:bg-surface-dark/30">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          label="Education"
          title="Academic foundation"
          description="Building knowledge across technology and business management."
        />

        <div className="relative">
          <div className="absolute left-[19px] top-0 hidden h-full w-px bg-border dark:bg-border-dark md:block" />

          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative flex gap-6 md:gap-8"
              >
                <div className="relative z-10 hidden shrink-0 md:flex">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent bg-white dark:bg-background-dark">
                    <GraduationCap size={16} className="text-accent" />
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 rounded-2xl border border-border bg-white p-6 shadow-soft transition-shadow hover:shadow-soft-lg dark:border-border-dark dark:bg-surface-dark"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-medium text-foreground dark:text-foreground-dark">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-accent">{edu.institution}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-sm text-muted dark:text-muted-light">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        {edu.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {edu.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="flex items-start gap-2 text-sm text-muted dark:text-muted-light"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
