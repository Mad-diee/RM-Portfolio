"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Download, ArrowDown, Linkedin, Github, Mail } from "lucide-react";
import { heroRotatingText, siteConfig } from "@/lib/data";
import { scrollToSection } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % heroRotatingText.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      {/* Subtle gradient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="mb-4">
            <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-sm font-medium text-accent">
              PGDM Candidate · Great Lakes Institute of Management
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl font-semibold leading-tight tracking-tight text-foreground dark:text-foreground-dark sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              Rohini
            </span>
          </motion.h1>

          <motion.div variants={item} className="mt-4 h-10 overflow-hidden">
            <motion.p
              key={textIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-xl text-muted dark:text-muted-light sm:text-2xl"
            >
              {heroRotatingText[textIndex]}
            </motion.p>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-lg text-lg leading-relaxed text-muted dark:text-muted-light"
          >
            Bridging technology and business strategy to drive product innovation,
            data-driven decisions, and operational excellence.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <a href={siteConfig.resumeUrl} download>
              <Button variant="primary" size="lg">
                <Download size={18} />
                Download Resume
              </Button>
            </a>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollToSection("projects")}
            >
              View Projects
              <ArrowDown size={18} />
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex items-center gap-4">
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
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-muted transition-all duration-300 hover:border-accent hover:text-accent hover:shadow-soft dark:border-border-dark dark:text-muted-light"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface to-white shadow-soft-lg dark:border-border-dark dark:from-surface-dark dark:to-background-dark">
            <div className="relative h-40 w-40 overflow-hidden rounded-full ring-4 ring-accent/15 sm:h-52 sm:w-52 lg:h-64 lg:w-64">
              <Image
                src="/images/rohini-menon.jpg"
                alt="Rohini Menon"
                fill
                priority
                sizes="(min-width: 1024px) 256px, 208px"
                className="object-cover"
              />
            </div>
            <p className="absolute bottom-8 text-center text-sm text-muted dark:text-muted-light">
              PGDM Class of 2028
            </p>
            {/* Decorative ring */}
            <div className="absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-br from-accent/20 to-transparent blur-sm" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted dark:text-muted-light"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
