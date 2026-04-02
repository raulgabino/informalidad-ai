"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-[#0a0a0a]" />

      {/* Subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[120px]" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.p
          className="text-amber-500 text-sm font-mono tracking-widest uppercase mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          InformalidadAI
        </motion.p>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span className="block">&iquest;La IA generativa</span>
          <span className="block mt-2">
            viene por{" "}
            <span className="bg-gradient-to-r from-amber-400 to-red-500 bg-clip-text text-transparent">
              tu trabajo
            </span>
            ?
          </span>
        </motion.h1>

        <motion.p
          className="mt-8 text-lg sm:text-xl text-[#a1a1a6] max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          La IA puede escribir un contrato legal en 30 segundos,
          <br className="hidden sm:block" /> pero no puede doblar una tortilla.
        </motion.p>

        <motion.p
          className="mt-4 text-base text-[#a1a1a6]/60 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Un analisis de 63 millones de trabajadores mexicanos, su exposicion
          a la inteligencia artificial y por que la informalidad importa.
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-[#a1a1a6]/30 flex items-start justify-center p-1.5"
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#a1a1a6]/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
