"use client";
import { motion } from "framer-motion";
import Image from "next/image";

import { merchItems } from "../src/data/merch";

export default function MerchSection() {
  return (
    <section className="py-24 text-white border-t border-white/5 relative" id="merch">
      <div className="pl-16 md:pl-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-wider font-headline uppercase text-white">
              Merch Store
            </h2>
            <p className="text-white/40 tracking-[0.3em] uppercase text-xs mt-3 font-light">
              Limited Vinyl Collection & Physical Releases
            </p>
          </motion.div>

          {/* Merch Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {merchItems.slice(0, 4).map((item, idx) => {
              const isDevilCard = idx === 0;
              const displayImage = isDevilCard ? "/Devil Fork.webp" : "";
              const displayTitle = isDevilCard ? "DEVIL FORK" : item.title;

              return (
                <motion.div
                  key={idx}
                  className="flex flex-col relative group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                >
                  {/* Product Visual Area */}
                  <div
                    className={`relative aspect-square w-full bg-zinc-950 border border-white/5 overflow-hidden flex items-center justify-center ${isDevilCard ? "p-0" : "p-6"
                      }`}
                  >
                    {isDevilCard ? (
                      <motion.div
                        className="relative w-full h-full shadow-2xl z-10 transition-transform duration-500 group-hover:scale-105"
                        animate={{ y: [0, -1, 0], rotate: [0, -0.25, 0.25, 0] }}
                        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <div className="relative w-full h-full border border-white/10 drop-shadow-[0_14px_18px_rgba(0,0,0,0.55)]">
                          <Image
                            src={displayImage}
                            alt={displayTitle}
                            fill
                            sizes="(max-width: 768px) 100vw, 320px"
                            unoptimized
                            className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                          />
                        </div>
                      </motion.div>
                    ) : (
                      <div className="relative w-full h-full border border-dashed border-white/10 rounded-3xl bg-white/5 flex items-center justify-center">
                        <span className="text-xs uppercase tracking-[0.35em] text-white/70">
                          Coming Soon
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="mt-6 flex flex-col items-center text-center">
                    <span className="text-[10px] text-white/40 tracking-widest uppercase mb-1 font-mono">
                      {isDevilCard ? item.note : ""}
                    </span>
                    <h3 className="text-sm font-semibold tracking-wider uppercase text-white min-h-[40px]">
                      {displayTitle}
                    </h3>
                    <span className="text-lg font-bold font-mono mt-1 text-white/80">
                      {isDevilCard ? item.price : "COMING SOON"}
                    </span>

                    <button className="mt-4 w-full py-2 bg-transparent hover:bg-white text-white hover:text-black font-semibold text-xs tracking-widest border border-white/20 hover:border-white transition-all duration-300" disabled={!isDevilCard}>
                      {isDevilCard ? "ADD TO CART" : "COMING SOON"}
                    </button>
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
