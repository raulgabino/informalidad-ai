"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function ContextSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div ref={ref} className="max-w-4xl mx-auto">
        <motion.p
          className="text-amber-500 text-sm font-mono tracking-widest uppercase mb-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          Primero, lo importante
        </motion.p>

        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          No hablamos de robots.
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-6xl mb-4">&#x1F4AC;</div>
            <h3 className="text-xl font-semibold text-amber-400 mb-3">
              IA Generativa
            </h3>
            <p className="text-[#a1a1a6] leading-relaxed">
              ChatGPT, Copilot, Midjourney. Herramientas que procesan{" "}
              <span className="text-white">texto, datos e imagenes</span>.
              Escriben reportes, analizan contratos, traducen documentos,
              generan codigo. Trabajan con informacion, no con materia.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="opacity-40"
          >
            <div className="text-6xl mb-4 grayscale">&#x1F916;</div>
            <h3 className="text-xl font-semibold text-[#a1a1a6] mb-3 line-through">
              Automatizacion robotica
            </h3>
            <p className="text-[#a1a1a6]/60 leading-relaxed">
              Brazos industriales, drones, vehiculos autonomos. Eso es otro
              fenomeno, con otros afectados. No es lo que medimos aqui.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 p-6 rounded-2xl bg-[#1d1d1f] border border-[#2d2d2f]"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-[#a1a1a6] text-sm leading-relaxed">
            <span className="text-white font-medium">
              Indice AIOE (AI Occupational Exposure)
            </span>{" "}
            &mdash; Desarrollado por Felten, Raj y Seamans (NYU). Mide que tan
            expuesta esta cada ocupacion a las capacidades de la IA:
            procesamiento de lenguaje, reconocimiento de patrones, toma de
            decisiones, generacion de contenido. Puntaje de 0 (nula exposicion) a
            1 (maxima exposicion).
          </p>
        </motion.div>
      </div>
    </section>
  );
}
