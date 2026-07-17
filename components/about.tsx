"use client";

import { motion } from "framer-motion";
import { GraduationCap, Target, Focus } from "lucide-react";
import { aboutContent } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card } from "@/components/ui/card";

const cardIcons = [GraduationCap, Target, Focus];

export function About() {
  return (
    <Section id="about" className="bg-surface/50 dark:bg-surface-dark/30">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          label="About"
          title="Technology meets business strategy"
          description="A unique blend of engineering expertise and business acumen."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left column - Summary */}
          <div>
            <p className="text-lg leading-relaxed text-muted dark:text-muted-light">
              {aboutContent.summary}
            </p>

            <div className="mt-10 space-y-6">
              {aboutContent.highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <span className="text-sm font-semibold">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground dark:text-foreground-dark">
                      {highlight.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted dark:text-muted-light">
                      {highlight.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right column - Cards */}
          <div className="space-y-4">
            {aboutContent.cards.map((card, index) => {
              const Icon = cardIcons[index];
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <Card className="group">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground dark:text-foreground-dark">
                          {card.title}
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {card.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-muted dark:text-muted-light"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
