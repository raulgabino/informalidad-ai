"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { Nacional } from "@/lib/types";

interface Props {
  nacional: Nacional;
}

export default function FormulaSection({ nacional }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const circles = [
    {
      label: "Exposicion\nocupacional",
      desc: "Que tan cognitivo es tu trabajo",
      color: "from-amber-400 to-amber-600",
      example: "Contador: 0.81",
      example2: "Albanil: 0.27",
    },
    {
      label: "Acceso\ndigital",
      desc: "Internet, computadora, smartphone",
      color: "from-blue-400 to-blue-600",
      example: "CDMX urbano: 0.85",
      example2: "Chiapas rural: 0.18",
    },
    {
      label: "Formalidad",
      desc: "Contrato y seguridad social",
      color: "from-emerald-400 to-emerald-600",
      example: "Formal: 100%",
      example2: "Informal: 50%",
    },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div ref={ref} className="max-w-5xl mx-auto text-center">
        <motion.p
          className="text-amber-500 text-sm font-mono tracking-widest uppercase mb-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          La formula
        </motion.p>

        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          Tres factores determinan tu exposicion real
        </motion.h2>

        <motion.p
          className="text-[#a1a1a6] text-lg max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          Los indices internacionales solo miden el primero. Nosotros medimos los tres.
        </motion.p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4 mb-16">
          {circles.map((c, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.2 }}
            >
              {i > 0 && (
                <span className="hidden md:block text-3xl text-[#a1a1a6] font-light">
                  &times;
                </span>
              )}
              <div className="flex flex-col items-center">
                <div
                  className={`w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br ${c.color} flex items-center justify-center p-4 shadow-lg`}
                >
                  <span className="text-white text-sm sm:text-base font-semibold text-center whitespace-pre-line leading-tight">
                    {c.label}
                  </span>
                </div>
                <p className="text-[#a1a1a6] text-sm mt-4 mb-2">{c.desc}</p>
                <p className="text-xs text-white/70 font-mono">{c.example}</p>
                <p className="text-xs text-white/40 font-mono">{c.example2}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Result comparison */}
        <motion.div
          className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1 }}
        >
          <div className="p-6 rounded-2xl bg-[#1d1d1f] border border-[#2d2d2f]">
            <p className="text-sm text-[#a1a1a6] mb-1">Trabajador formal</p>
            <p className="text-4xl font-bold text-amber-400">
              {(nacional.exposicion_media_formal * 100).toFixed(0)}%
            </p>
            <p className="text-sm text-[#a1a1a6] mt-1">exposicion promedio</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#1d1d1f] border border-[#2d2d2f]">
            <p className="text-sm text-[#a1a1a6] mb-1">Trabajador informal</p>
            <p className="text-4xl font-bold text-[#a1a1a6]">
              {(nacional.exposicion_media_informal * 100).toFixed(0)}%
            </p>
            <p className="text-sm text-[#a1a1a6] mt-1">exposicion promedio</p>
          </div>
        </motion.div>

        <motion.p
          className="text-amber-400 font-semibold text-xl mt-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.4 }}
        >
          {nacional.ratio_formal_informal}x mas exposicion para los formales
        </motion.p>
      </div>
    </section>
  );
}
