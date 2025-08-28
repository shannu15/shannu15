"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

type SectionProps = {
  id?: string;
  title: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, title, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("py-20 md:py-28", className)}>
      <div className="container mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-64px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground/90"
        >
          {title}
        </motion.h2>
        <div className="mt-8 md:mt-10">{children}</div>
      </div>
    </section>
  );
}

