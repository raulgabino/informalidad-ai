"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function FuturesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div ref={ref} className="max-w-5xl mx-auto">
        <motion.p
          className="text-amber-500 text-sm font-mono tracking-widest uppercase mb-8 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          Y ahora que
        </motion.p>

        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          Dos futuros posibles
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            className="p-8 rounded-2xl bg-gradient-to-b from-red-950/30 to-[#1d1d1f] border border-red-900/30"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <div className="text-4xl mb-4">&#x26A0;&#xFE0F;</div>
            <h3 className="text-2xl font-bold text-red-400 mb-4">
              Digitalizar sin formalizar
            </h3>
            <p className="text-[#a1a1a6] leading-relaxed mb-4">
              Si Mexico cierra la brecha digital sin formalizar el empleo,
              millones de trabajadores informales quedaran expuestos a la
              disrupcion de la IA{" "}
              <span className="text-white">
                sin red de seguridad social
              </span>
              .
            </p>
            <p className="text-[#a1a1a6] leading-relaxed">
              Sin seguro de desempleo, sin acceso a capacitacion, sin
              prestaciones. La tecnologia llega, pero la proteccion no.
            </p>
          </motion.div>

          <motion.div
            className="p-8 rounded-2xl bg-gradient-to-b from-amber-950/30 to-[#1d1d1f] border border-amber-900/30"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            <div className="text-4xl mb-4">&#x1F504;</div>
            <h3 className="text-2xl font-bold text-amber-400 mb-4">
              Formalizar sin preparar para IA
            </h3>
            <p className="text-[#a1a1a6] leading-relaxed mb-4">
              Si se formaliza el empleo sin preparar a los trabajadores para la
              era de la IA, los nuevos formales entran directamente a la{" "}
              <span className="text-white">zona de mayor exposicion</span>.
            </p>
            <p className="text-[#a1a1a6] leading-relaxed">
              Con contrato pero sin habilidades digitales. Formalizados hoy,
              desplazados manana.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 p-8 rounded-2xl bg-[#1d1d1f] border border-emerald-900/30 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
        >
          <h3 className="text-2xl font-bold text-emerald-400 mb-4">
            El camino viable
          </h3>
          <p className="text-[#a1a1a6] leading-relaxed max-w-2xl mx-auto">
            Formalizar, digitalizar y capacitar{" "}
            <span className="text-white">al mismo tiempo</span>. La transicion
            hacia la IA generativa requiere politica publica que reconozca que
            58% del mercado laboral opera bajo reglas distintas al modelo que
            asumen los indices internacionales.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
