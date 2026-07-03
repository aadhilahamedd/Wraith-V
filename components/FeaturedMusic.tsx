"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { tracks } from "../src/data/music";
import { FaSpotify, FaApple, FaYoutube } from "react-icons/fa";

export default function FeaturedMusic() {
  return (
    <section className="py-24 text-white relative overflow-hidden" id="featured-music">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#e4c3a8]/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="pl-16 md:pl-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-24"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-wider font-headline uppercase text-white">
              Featured <span className="font-normal text-[#e4c3a8] tracking-wide">Tracks</span>
            </h2>
            <p className="text-[#e4c3a8]/80 tracking-[0.5em] uppercase text-[10px] md:text-xs mt-4 font-mono font-medium">
              Latest Releases & Collaborations
            </p>
          </motion.div>

          <div className="flex flex-col space-y-32">
            {tracks.map((track) => {
              const spacedTitle = track.title.split("").join(" ");

              return (
                <motion.div
                  key={track.id}
                  className="relative w-full min-h-[60vh] flex flex-col items-center justify-center py-12"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  {/* Giant Semi-Transparent Background Title */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
                    <span className="text-[12vw] font-black text-[#e4c3a8]/5 uppercase tracking-[0.2em] whitespace-nowrap block text-center">
                      {spacedTitle}
                    </span>
                  </div>

                  {/* Content Container */}
                  <div className="relative z-10 flex flex-col items-center max-w-md w-full">
                    {/* Album Cover Art */}
                    <div className="relative w-full aspect-square bg-zinc-950 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden group">
                      <motion.div
                        className="relative w-full h-full"
                        animate={{ scale: [1, 1.06, 1] }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Image
                          src={track.cover}
                          alt={track.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 450px"
                          className="object-cover"
                        />
                      </motion.div>
                      {/* Hover Overlay Sheen */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#e4c3a8]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    </div>

                    {/* Metadata & Links Below Artwork */}
                    <div className="mt-8 w-full flex flex-col items-center text-center">
                      {/* Track Title */}
                      <h3 className="text-2xl md:text-3xl font-extrabold tracking-wider font-headline uppercase text-white mb-2 electric-glow">
                        {track.title}
                      </h3>

                      {/* Track info line */}
                      <span className="font-mono text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-white/40 mb-3">
                        WRAITH V // RELEASE {track.releaseYear}
                      </span>

                      {/* Subtitle / Tags */}
                      <p className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-[#e4c3a8]/60 mb-6">
                        {track.tags.join(" • ")}
                      </p>

                      {/* Minimalist Streaming Links */}
                      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-4 border-t border-white/5 w-full">
                        <Link
                          href={track.spotify}
                          target="_blank"
                          className="flex items-center gap-2 font-mono text-[10px] md:text-xs tracking-[0.25em] text-white/60 hover:text-[#e4c3a8] transition-colors duration-300 uppercase"
                        >
                          <FaSpotify className="text-[#1DB954]" size={14} />
                          Spotify
                        </Link>
                        <span className="text-white/10 pointer-events-none font-mono text-xs hidden sm:inline">/</span>
                        <Link
                          href={track.appleMusic}
                          target="_blank"
                          className="flex items-center gap-2 font-mono text-[10px] md:text-xs tracking-[0.25em] text-white/60 hover:text-[#e4c3a8] transition-colors duration-300 uppercase"
                        >
                          <FaApple className="text-[#FA243C]" size={14} />
                          Apple
                        </Link>
                        <span className="text-white/10 pointer-events-none font-mono text-xs hidden sm:inline">/</span>
                        <Link
                          href={track.youtube}
                          target="_blank"
                          className="flex items-center gap-2 font-mono text-[10px] md:text-xs tracking-[0.25em] text-white/60 hover:text-[#e4c3a8] transition-colors duration-300 uppercase"
                        >
                          <FaYoutube className="text-[#FF0000]" size={14} />
                          YouTube
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
