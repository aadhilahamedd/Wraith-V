"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function SignupSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="py-24 text-white border-t border-white/5 relative" id="signup">
      {/* Background visual element */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/[0.01] rounded-full filter blur-[100px] pointer-events-none" />

      <div className="pl-16 md:pl-20">
        <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-wider font-headline uppercase text-white">
              Join The Wraith
            </h2>
            <p className="text-white/40 tracking-[0.2em] uppercase text-xs mt-3 max-w-md mx-auto leading-relaxed">
              Subscribe to receive exclusive music drops, early access to tour tickets, and merchandise releases.
            </p>
          </motion.div>

          <motion.div
            className="mt-12 max-w-md mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {subscribed ? (
              <motion.div
                className="p-6 bg-zinc-900 border border-white/10"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-sm font-semibold tracking-widest text-white uppercase">
                  YOU HAVE JOINED THE WRAITH.
                </p>
                <p className="text-xs text-white/50 uppercase mt-2 tracking-wider">
                  Check your inbox for confirmation.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="ENTER EMAIL ADDRESS"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-grow px-5 py-4 bg-zinc-900/50 border border-white/15 text-white placeholder-white/20 text-xs tracking-widest focus:outline-none focus:border-white focus:bg-zinc-900 transition-all duration-300 font-mono"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-white text-black hover:bg-zinc-200 transition-all duration-300 font-semibold text-xs tracking-widest uppercase cursor-pointer whitespace-nowrap"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
