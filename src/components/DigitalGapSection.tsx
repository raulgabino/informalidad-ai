"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { BrechaDigital } from "@/lib/types";

interface Props {
  brecha: BrechaDigital;
}

export default function DigitalGapSection({ brecha }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const urbPct = Math.round(brecha.urbano.acceso_digital * 100);
  const rurPct = Math.round(brecha.rural.acceso_digital * 100);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div ref={ref} className="max-w-4xl mx-auto">
        <motion.p
          className="text-amber-500 text-sm font-mono tracking-widest uppercase mb-8 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          La barrera invisible
        </motion.p>

        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          No te puede reemplazar una IA
          <br />
          <span className="text-[#a1a1a6]">si no tienes internet.</span>
        </motion.h2>

        <motion.p
          className="text-[#a1a1a6] text-lg text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          La exposicion real a la IA depende del acceso digital. Sin
          conectividad, la disrupcion tecnologica simplemente no llega.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* Urban */}
          <motion.div
            className="p-8 rounded-2xl bg-[#1d1d1f] border border-[#2d2d2f] text-center"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            <p className="text-sm text-[#a1a1a6] uppercase tracking-wider mb-2">
              Urbano
            </p>
            <p className="text-6xl font-bold text-white mb-4">{urbPct}%</p>
            <div className="w-full h-3 bg-[#2d2d2f] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
                initial={{ width: 0 }}
                animate={isInView ? { width: `${urbPct}%` } : {}}
                transition={{ duration: 1.5, delay: 0.8 }}
              />
            </div>
            <p className="text-sm text-[#a1a1a6] mt-3">
              {Math.round(brecha.urbano.poblacion / 1e6)}M trabajadores
            </p>
          </motion.div>

          {/* Rural */}
          <motion.div
            className="p-8 rounded-2xl bg-[#1d1d1f] border border-[#2d2d2f] text-center"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6 }}
          >
            <p className="text-sm text-[#a1a1a6] uppercase tracking-wider mb-2">
              Rural
            </p>
            <p className="text-6xl font-bold text-[#a1a1a6] mb-4">{rurPct}%</p>
            <div className="w-full h-3 bg-[#2d2d2f] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#a1a1a6] rounded-full"
                initial={{ width: 0 }}
                animate={isInView ? { width: `${rurPct}%` } : {}}
                transition={{ duration: 1.5, delay: 0.9 }}
              />
            </div>
            <p className="text-sm text-[#a1a1a6] mt-3">
              {Math.round(brecha.rural.poblacion / 1e6)}M trabajadores
            </p>
          </motion.div>
        </div>

        <motion.p
          className="text-center text-sm text-[#a1a1a6]/60 mt-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
        >
          Indice de Acceso Digital: internet, tipo de conexion, computadora y smartphone.
          <br />
          Fuente: ENDUTIH 2024 (INEGI).
        </motion.p>
      </div>
    </section>
  );
}
