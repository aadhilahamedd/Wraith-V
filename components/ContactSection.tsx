"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
    }
  };

  return (
    <section className="py-24 text-white border-t border-white/5 relative" id="contact">
      <div className="pl-16 md:pl-20">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-wider font-headline uppercase text-white">
              Contact
            </h2>
            <p className="text-white/40 tracking-[0.3em] uppercase text-xs mt-3 font-light">
              Inquiries & Representation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-8">
            {/* Booking & Management details */}
            <motion.div
              className="flex flex-col justify-between"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-8 font-mono">
                <div>
                  <h4 className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-1">MANAGEMENT</h4>
                  <p className="text-sm font-semibold tracking-wider">MGMT@WRAITHV.COM</p>
                </div>

                <div>
                  <h4 className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-1">BOOKINGS (NORTH & SOUTH AMERICA)</h4>
                  <p className="text-sm font-semibold tracking-wider">AMERICA-BOOKINGS@WRAITHV.COM</p>
                </div>

                <div>
                  <h4 className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-1">BOOKINGS (EUROPE, ASIA & ROW)</h4>
                  <p className="text-sm font-semibold tracking-wider">GLOBAL-BOOKINGS@WRAITHV.COM</p>
                </div>

                <div>
                  <h4 className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-1">PRESS & PUBLICITY</h4>
                  <p className="text-sm font-semibold tracking-wider">PR@WRAITHV.COM</p>
                </div>
              </div>

              <div className="mt-12 lg:mt-0 pt-8 border-t border-white/5 text-xs text-white/30 tracking-widest font-mono uppercase">
                // DESIGNED BY ANTIGRAVITY FOR WRAITH V
              </div>
            </motion.div>

            {/* Quick Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {submitted ? (
                <div className="p-8 bg-zinc-900 border border-white/10 flex flex-col items-center justify-center h-full min-h-[300px] text-center">
                  <p className="text-sm font-semibold tracking-widest text-white uppercase">
                    MESSAGE TRANSMITTED.
                  </p>
                  <p className="text-xs text-white/50 uppercase mt-2 tracking-wider">
                    Our team will establish contact shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-white/40 mb-2 font-mono">YOUR NAME</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-900/50 border border-white/10 text-white text-xs tracking-widest focus:outline-none focus:border-white transition-all duration-300 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-white/40 mb-2 font-mono">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-900/50 border border-white/10 text-white text-xs tracking-widest focus:outline-none focus:border-white transition-all duration-300 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-white/40 mb-2 font-mono">MESSAGE</label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-900/50 border border-white/10 text-white text-xs tracking-widest focus:outline-none focus:border-white transition-all duration-300 font-mono resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-white text-black hover:bg-zinc-200 transition-all duration-300 font-semibold text-xs tracking-widest uppercase cursor-pointer"
                  >
                    SEND INQUIRY
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
