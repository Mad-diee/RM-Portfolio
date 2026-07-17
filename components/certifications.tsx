"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";

export function Certifications() {
  return (
    <Section id="certifications" className="bg-surface/50 dark:bg-surface-dark/30">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          label="Certifications"
          title="Professional credentials"
          description="Validated expertise in cloud computing and agile product ownership."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-white p-8 shadow-soft transition-shadow hover:shadow-soft-lg dark:border-border-dark dark:bg-surface-dark"
            >
              {/* Accent gradient top border */}
              <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-accent to-accent-light" />

              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Award size={24} />
                </div>
                <Badge variant="outline">{cert.year}</Badge>
              </div>

              <h3 className="mt-6 text-lg font-medium text-foreground dark:text-foreground-dark">
                {cert.name}
              </h3>
              <p className="mt-1 text-sm text-accent">{cert.issuer}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted dark:text-muted-light">
                {cert.description}
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs text-muted dark:text-muted-light">
                <ExternalLink size={12} />
                <span>Credential ID: {cert.credentialId}</span>
              </div>
            </motion.div>
          ))}

          {/* Placeholder for future certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-8 dark:border-border-dark"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-muted dark:bg-background-dark dark:text-muted-light">
              <Award size={24} />
            </div>
            <p className="mt-4 text-sm font-medium text-muted dark:text-muted-light">
              More certifications coming soon
            </p>
            <p className="mt-1 text-xs text-muted/70 dark:text-muted-light/70">
              Currently pursuing additional credentials
            </p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
