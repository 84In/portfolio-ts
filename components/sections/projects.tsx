"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

const projects = [
  { title: "Portfolio Website", year: "2025" },
  { title: "Admin Dashboard", year: "2024" },
];

export default function Projects() {
  return (
    <section className="mt-32 space-y-8">
      <h2 className="text-3xl font-semibold">Selected Work</h2>

      <div className="space-y-6">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="border-b pb-4"
          >
            <div className="flex justify-between">
              <span>{p.title}</span>
              <span className="text-muted-foreground">{p.year}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
