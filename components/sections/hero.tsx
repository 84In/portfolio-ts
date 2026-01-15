"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

export default function Hero() {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      animate="show"
      className="min-h-[70vh] flex flex-col justify-center"
    >
      <h1 className="text-5xl md:text-7xl font-bold leading-tight">
        Frontend <br /> Developer
      </h1>

      <p className="mt-6 max-w-xl text-muted-foreground text-lg">
        I build clean interfaces, smooth animations, and meaningful digital
        experiences.
      </p>
    </motion.section>
  );
}
