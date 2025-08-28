"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section className="pt-12 md:pt-20">
      <div className="container mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-semibold tracking-tight"
          >
            {siteConfig.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-4 text-lg md:text-xl text-foreground/70"
          >
            {siteConfig.tagline}
          </motion.p>
          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="rounded-full bg-foreground text-background text-sm px-5 py-3 hover:opacity-90 transition-opacity"
            >
              View Projects
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded-full border border-foreground/20 text-foreground text-sm px-5 py-3 hover:bg-foreground/5 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
        <div className="justify-self-center">
          <div className="relative h-56 w-56 md:h-72 md:w-72 rounded-2xl overflow-hidden ring-1 ring-black/5 dark:ring-white/10 shadow-2xl">
            <Image
              src="/headshot.jpg"
              alt={`${siteConfig.name} portrait`}
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

