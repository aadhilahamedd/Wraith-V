"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { merchItems } from "../../src/data/merch";

const devilForkFallback = {
  note: "LIMITED RELEASE",
  price: "$35.00",
};

export default function MerchPage() {
  return (
    <main className="min-h-screen bg-black text-white pt-32 pb-24">
      <div className="pl-16 md:pl-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl md:text-4xl font-bold tracking-wider font-headline uppercase whitespace-nowrap">
              Official Store
            </h1>
            <p className="text-white/40 tracking-[0.3em] uppercase text-xs mt-3 font-light">
              Exclusive Apparel & Physical Releases
            </p>
          </motion.div>

          {/* Merch Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Devil Fork Card (from home merch section) */}
            <motion.div
              className="flex flex-col relative group"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-square w-full bg-zinc-950 border border-white/5 overflow-hidden flex items-center justify-center p-0">
                <motion.div
                  className="relative w-full h-full shadow-2xl z-10 transition-transform duration-500 group-hover:scale-105"
                  animate={{ y: [0, -1, 0], rotate: [0, -0.25, 0.25, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="relative w-full h-full border border-white/10 drop-shadow-[0_14px_18px_rgba(0,0,0,0.55)]">
                    <Image
                      src="/Devil Fork.webp"
                      alt="DEVIL FORK"
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      unoptimized
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                    />
                  </div>
                </motion.div>
              </div>

              <div className="mt-6 flex flex-col items-center text-center flex-1">
                <span className="text-[10px] text-white/40 tracking-widest uppercase mb-1 font-mono">
                  {merchItems[0].note}
                </span>
                <h3 className="text-base md:text-lg font-semibold tracking-wider uppercase text-white min-h-[50px] flex items-center justify-center">
                  DEVIL FORK
                </h3>
                <span className="text-xl font-bold font-mono mt-1 text-white/80">
                  {merchItems[0].price}
                </span>

                <button className="mt-6 w-full py-3 bg-transparent hover:bg-white text-white hover:text-black font-semibold text-xs tracking-widest border border-white/20 hover:border-white transition-all duration-300">
                  ADD TO CART
                </button>
              </div>
            </motion.div>

            {merchItems.map((item, idx) => {
              return (
                <motion.div
                  key={item.id}
                  className="flex flex-col relative group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                >
                  {/* Product Visual Area */}
                  <div className="relative aspect-square w-full bg-zinc-950 border border-white/5 overflow-hidden flex items-center justify-center p-6">
                    <div className="relative w-full h-full border border-dashed border-white/10 rounded-3xl bg-white/5 flex items-center justify-center">
                      <span className="text-xs uppercase tracking-[0.35em] text-white/70">
                        Coming Soon
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="mt-6 flex flex-col items-center text-center flex-1">
                    <span className="text-[10px] text-white/40 tracking-widest uppercase mb-1 font-mono">
                      {""}
                    </span>
                    <h3 className="text-base md:text-lg font-semibold tracking-wider uppercase text-white min-h-[50px] flex items-center justify-center">
                      COMING SOON
                    </h3>
                    <span className="text-xl font-bold font-mono mt-1 text-white/80">
                      {""}
                    </span>

                    <button className="mt-6 w-full py-3 bg-transparent hover:bg-white text-white hover:text-black font-semibold text-xs tracking-widest border border-white/20 hover:border-white transition-all duration-300" disabled>
                      COMING SOON
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
