"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedNumber from "./AnimatedNumber";
import type { Nacional, BrechaDigital } from "@/lib/types";

interface Props {
  nacional: Nacional;
  brecha: BrechaDigital;
}

export default function InformalitySection({ nacional, brecha }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const infPercent = Math.round(nacional.tasa_informalidad * 100);
  const formalPop = Math.round(
    nacional.poblacion_ocupada * (1 - nacional.tasa_informalidad) / 1e6
  );
  const informalPop = Math.round(
    nacional.poblacion_ocupada * nacional.tasa_informalidad / 1e6
  );

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div ref={ref} className="max-w-4xl mx-auto text-center">
        <motion.p
          className="text-amber-500 text-sm font-mono tracking-widest uppercase mb-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          El dato que lo cambia todo
        </motion.p>

        <motion.div
          className="mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <AnimatedNumber
            value={infPercent}
            suffix="%"
            className="text-8xl sm:text-9xl md:text-[10rem] font-bold bg-gradient-to-r from-amber-400 to-red-500 bg-clip-text text-transparent"
            duration={2.5}
          />
        </motion.div>

        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          de los trabajadores mexicanos son informales
        </motion.h2>

        <motion.p
          className="text-[#a1a1a6] text-lg max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          Sin contrato, sin seguro social, sin prestaciones.{" "}
          <span className="text-white">
            {informalPop} millones de personas
          </span>{" "}
          trabajan asi cada dia. Los {formalPop} millones restantes son formales.
        </motion.p>

        {/* 10 person icons */}
        <motion.div
          className="flex justify-center gap-3 sm:gap-4 mb-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              className={`w-8 h-12 sm:w-10 sm:h-14 rounded-lg ${
                i < Math.round(infPercent / 10)
                  ? "bg-gradient-to-b from-amber-500 to-red-500"
                  : "bg-[#2d2d2f]"
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 + i * 0.08 }}
            />
          ))}
        </motion.div>

        <motion.p
          className="text-sm text-[#a1a1a6]/60"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.8 }}
        >
          Cada bloque representa ~6.3 millones de trabajadores.
          <br />
          Fuente: ENOE 2025-T4 (INEGI). Informalidad medida por acceso a seguridad social.
        </motion.p>
      </div>
    </section>
  );
}
