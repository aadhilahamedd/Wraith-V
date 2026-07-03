"use client";
import { motion } from "framer-motion";

interface TourDate {
  date: string;
  city: string;
  venue: string;
  status: "Tickets" | "Sold Out" | "Low Stock";
}

const tourDates: TourDate[] = [
  { date: "JUL 5", city: "IBIZA, SPAIN", venue: "PACHA", status: "Tickets" },
  { date: "JUL 31", city: "AMSTERDAM, NETHERLANDS", venue: "DEKMANTEL FESTIVAL", status: "Tickets" },
  { date: "AUG 8", city: "SAALBURG-EBERSDORF, GERMANY", venue: "SONNEMONDSTERNE FESTIVAL", status: "Tickets" },
  { date: "OCT 18", city: "BERLIN, GERMANY", venue: "BERGHAIN (HALLE)", status: "Sold Out" },
  { date: "NOV 02", city: "TOKYO, JAPAN", venue: "WOMB TOKYO", status: "Low Stock" },
  { date: "NOV 09", city: "NEW YORK, USA", venue: "BROOKLYN MIRAGE", status: "Tickets" },
];

export default function TourSection() {
  return (
    <section className="py-24 bg-black text-white border-t border-white/5 relative" id="tour">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.02] rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-left mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-wider font-headline uppercase text-white">
            Tour Dates
          </h2>
          <p className="text-white/40 tracking-[0.3em] uppercase text-xs mt-4 font-light">
            Live Experience 2026
          </p>
        </motion.div>

        {/* Tour List */}
        <div className="flex flex-col space-y-16">
          {tourDates.map((tour, idx) => (
            <motion.div
              key={idx}
              className="flex flex-col items-start text-left"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
            >
              {/* Date */}
              <div className="text-[#e4c3a8] font-normal text-xs md:text-sm tracking-[0.08em] mb-4 uppercase">
                {tour.date}
              </div>

              {/* Venue & Location */}
              <div className="flex flex-col mb-4">
                <span className="text-base md:text-lg font-normal tracking-[0.08em] uppercase text-white mb-1">
                  {tour.venue}
                </span>
                <span className="text-xs md:text-sm text-white/50 tracking-[0.08em] uppercase">
                  {tour.city}
                </span>
              </div>

              {/* Status Action */}
              <div className="pt-2">
                {tour.status === "Sold Out" ? (
                  <span className="text-[10px] md:text-xs text-white/20 line-through tracking-[0.08em] uppercase select-none">
                    Sold Out
                  </span>
                ) : tour.status === "Low Stock" ? (
                  <button className="text-[10px] md:text-xs text-caution-yellow hover:text-white transition-colors duration-300 tracking-[0.08em] uppercase underline underline-offset-4 cursor-pointer">
                    Low Stock - Tickets
                  </button>
                ) : (
                  <button className="text-[10px] md:text-xs text-white/60 hover:text-white transition-colors duration-300 tracking-[0.08em] uppercase underline underline-offset-4 cursor-pointer">
                    Tickets
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
