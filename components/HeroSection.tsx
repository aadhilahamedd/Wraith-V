"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section id="hero" className="relative flex items-center justify-center h-screen overflow-hidden">
      {/* Background Image with subtle Ken Burns zoom animation */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none"
        animate={{ scale: [1.02, 1.07, 1.02] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Image
          src="/Hero section.webp"
          alt="Wraith V Hero Background"
          fill
          priority
          className="object-cover object-center opacity-85"
        />
      </motion.div>

      {/* Dark Overlay for premium text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient(circle_at_center,rgba(0,0,0,0.2),rgba(0,0,0,0.8)) z-10 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-20 text-center max-w-4xl pl-16 pr-4 md:px-4 flex flex-col items-center">
        <motion.h1
          className="text-7xl md:text-[9rem] font-bold text-white tracking-wider font-headline leading-none select-none drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          
        </motion.h1>
        
        <motion.p
          className="mt-6 text-xs md:text-sm text-[#e4c3a8]/80 font-mono tracking-[0.6em] uppercase max-w-2xl select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.2 }}
        >
          Where Tradition Meets Bass
        </motion.p>
        
        <motion.div
          className="mt-12 flex flex-col sm:flex-row justify-center gap-4 z-20"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 450, damping: 20 }}
          >
            <Link
              href="#featured-music"
              className="px-6 py-3 bg-transparent text-[#e4c3a8] hover:bg-[#e4c3a8] hover:text-black font-mono text-[10px] md:text-xs tracking-[0.3em] font-semibold border border-[#e4c3a8]/35 hover:border-[#e4c3a8] transition-all duration-300 block text-center rounded-none"
            >
              LISTEN NOW
            </Link>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 450, damping: 20 }}
          >
            <Link
              href="#tour"
              className="px-6 py-3 bg-transparent text-white/70 hover:bg-[#e4c3a8]/10 hover:text-[#e4c3a8] font-mono text-[10px] md:text-xs tracking-[0.3em] font-semibold border border-white/15 hover:border-[#e4c3a8]/50 transition-all duration-300 block text-center rounded-none"
            >
              TOUR DATES
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        onClick={() => {
          document.getElementById("featured-music")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <svg
          className="w-6 h-6 text-white/50 hover:text-white transition-colors duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}

