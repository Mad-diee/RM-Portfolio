"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { achievements } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";

function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    const numericMatch = value.match(/(\d+)/);
    if (!numericMatch) {
      setDisplay(value);
      return;
    }

    const target = parseInt(numericMatch[1], 10);
    const suffix = value.replace(numericMatch[0], "");
    const duration = 1500;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setDisplay(`${current}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return <span ref={ref}>{display}</span>;
}

export function Achievements() {
  return (
    <Section id="achievements" className="bg-surface/50 dark:bg-surface-dark/30">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          label="Achievements"
          title="By the numbers"
          description="Milestones along my professional and academic journey."
          className="mx-auto text-center"
        />

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {achievements.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl border border-border bg-white p-8 text-center dark:border-border-dark dark:bg-surface-dark"
            >
              <p className="text-3xl font-semibold text-accent md:text-4xl">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="mt-2 text-sm text-muted dark:text-muted-light">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
