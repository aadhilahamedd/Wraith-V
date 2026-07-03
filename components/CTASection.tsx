"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-[var(--color-surface)] py-20 text-center relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] mb-6">
          Experience the Sound.
        </h2>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <Link href="/music" className="inline-block px-8 py-3 bg-[var(--color-primary)] text-[var(--color-on-primary)] rounded-none shadow-lg hover:bg-[var(--color-primary)]/80 transition">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Music
            </motion.span>
          </Link>
          <Link href="/tour" className="inline-block px-8 py-3 bg-[var(--color-secondary)] text-[var(--color-on-primary)] rounded-none shadow-lg hover:bg-[var(--color-secondary)]/80 transition">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Tour
            </motion.span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
