"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className="px-6 py-24 border-t border-[#1d1d1f]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <p className="text-amber-500 text-sm font-mono tracking-widest uppercase mb-4">
            Datos abiertos
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Explora los datos tu mismo
          </h2>
          <p className="text-[#a1a1a6] max-w-xl mx-auto">
            Todo el codigo, los datos procesados y la metodologia estan
            disponibles en GitHub.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-colors text-center"
          >
            Ver en GitHub
          </a>
          <a
            href="#metodologia"
            className="px-8 py-3 border border-[#2d2d2f] text-white font-medium rounded-full hover:border-[#a1a1a6] transition-colors text-center"
          >
            Metodologia
          </a>
        </motion.div>

        {/* Methodology collapsible */}
        <motion.details
          id="metodologia"
          className="mb-16 p-6 rounded-2xl bg-[#1d1d1f] border border-[#2d2d2f]"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          <summary className="cursor-pointer text-white font-medium mb-4 list-none">
            <span className="flex items-center gap-2">
              <span className="text-amber-500">&#9654;</span> Nota metodologica
            </span>
          </summary>
          <div className="text-sm text-[#a1a1a6] space-y-4 leading-relaxed">
            <p>
              <strong className="text-white">Fuentes de datos:</strong> ENOE
              2025-T4 (INEGI, 203,688 registros, factor de expansion trimestral),
              ENDUTIH 2024 (INEGI, microdatos de hogares), SINCO 2019 (catalogo
              de ocupaciones, 492 grupos unitarios), Indice AIOE (Felten, Raj y
              Seamans, 2021).
            </p>
            <p>
              <strong className="text-white">Crosswalk ocupacional:</strong>{" "}
              SINCO &rarr; SOC (via tablas comparativas del paquete
              occupationcross) &rarr; AIOE. Cobertura: 96.1% de la poblacion
              ocupada. Matching a 5 digitos (minor group) con complemento
              SINCO &rarr; ISCO-08 &rarr; SOC.
            </p>
            <p>
              <strong className="text-white">Indice de Acceso Digital:</strong>{" "}
              Compuesto de 4 componentes normalizados [0,1]: penetracion de
              internet, tipo de conexion, acceso a computadora, acceso a
              smartphone. Calculado a nivel estrato (entidad &times; urbano/rural), 64
              estratos.
            </p>
            <p>
              <strong className="text-white">Informalidad:</strong> Medida por
              acceso a seguridad social (SEG_SOC en ENOE), no por TIL. La
              correlacion entre ambas medidas es ~0.90. SEG_SOC sobreestima
              informalidad en ~2.4 puntos porcentuales respecto a TIL.
            </p>
            <p>
              <strong className="text-white">Formula:</strong>{" "}
              <code className="bg-black/50 px-2 py-0.5 rounded text-amber-400">
                exposicion_efectiva = AIOE &times; acceso_digital &times; (1 &minus; 0.5 &times;
                informal)
              </code>
              . El factor 0.5 para informales refleja la menor probabilidad de
              adopcion tecnologica en ausencia de incentivos empresariales.
            </p>
            <p>
              <strong className="text-white">Limitaciones:</strong> (1)
              Un solo trimestre, no tendencia temporal. (2) AIOE fue
              desarrollado para el mercado laboral estadounidense; la traduccion
              via crosswalk introduce ruido. (3) 3.6% de la poblacion ocupada
              carece de codigo SINCO y recibe exposicion = 0.
            </p>
          </div>
        </motion.details>

        <div className="text-center text-sm text-[#a1a1a6] space-y-2">
          <p>
            Desarrollado por{" "}
            <a
              href="mailto:raulgabino@gmail.com"
              className="text-white hover:text-amber-400 transition-colors"
            >
              Raul Gabino Quilantan
            </a>
          </p>
          <p>
            Datos: INEGI (ENOE 2025-T4, ENDUTIH 2024) &bull; Indice: Felten,
            Raj &amp; Seamans (NYU)
          </p>
          <p className="text-[#a1a1a6]/60">2025</p>
        </div>
      </div>
    </footer>
  );
}
