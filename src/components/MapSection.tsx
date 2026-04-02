"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState, useMemo } from "react";
import * as d3 from "d3";
import type { Estado } from "@/lib/types";

interface GeoFeature {
  type: string;
  properties: { CVE_ENT: string; name: string };
  geometry: { type: string; coordinates: number[][][] };
}

interface GeoJSON {
  type: string;
  features: GeoFeature[];
}

interface Props {
  estados: Estado[];
}

export default function MapSection({ estados }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [selected, setSelected] = useState<Estado | null>(null);
  const [geo, setGeo] = useState<GeoJSON | null>(null);
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    estado: Estado;
  } | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    fetch("/data/mexico-states.json")
      .then((r) => r.json())
      .then(setGeo);
  }, []);

  const estadoMap = useMemo(
    () => new Map(estados.map((e) => [e.ent_code, e])),
    [estados]
  );

  // Draw map once when geo loads and section is in view
  useEffect(() => {
    if (!geo || !svgRef.current || !isInView || drawn) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const container = svgRef.current.parentElement;
    const width = container?.clientWidth || 800;
    const height = Math.min(width * 0.6, 500);

    svg.attr("width", width).attr("height", height);

    const projection = d3
      .geoMercator()
      .fitSize([width, height], geo as unknown as d3.GeoPermissibleObjects);

    const path = d3.geoPath().projection(projection);

    const colorScale = d3
      .scaleSequential(d3.interpolateYlOrRd)
      .domain([0.05, 0.5]);

    svg
      .selectAll("path")
      .data(geo.features)
      .join("path")
      .attr("d", (d) => path(d as unknown as d3.GeoPermissibleObjects) || "")
      .attr("fill", (d) => {
        const est = estadoMap.get(d.properties.CVE_ENT);
        return est ? colorScale(est.exposicion_efectiva) : "#1d1d1f";
      })
      .attr("stroke", "#000")
      .attr("stroke-width", 0.5)
      .attr("cursor", "pointer")
      .on("mouseenter", function (event, d) {
        d3.select(this).attr("stroke", "#f59e0b").attr("stroke-width", 2);
        const est = estadoMap.get(d.properties.CVE_ENT);
        if (est) {
          setTooltip({ x: event.clientX, y: event.clientY, estado: est });
        }
      })
      .on("mousemove", function (event) {
        setTooltip((prev) =>
          prev ? { ...prev, x: event.clientX, y: event.clientY } : null
        );
      })
      .on("mouseleave", function () {
        d3.select(this).attr("stroke", "#000").attr("stroke-width", 0.5);
        setTooltip(null);
      })
      .on("click", function (_, d) {
        const est = estadoMap.get(d.properties.CVE_ENT);
        if (est) setSelected(est);
      });

    setDrawn(true);
  }, [geo, isInView, drawn, estadoMap]);

  return (
    <section
      className="min-h-screen flex flex-col items-center justify-center px-6 py-24"
      id="mapa"
    >
      <div ref={ref} className="max-w-6xl mx-auto w-full">
        <motion.p
          className="text-amber-500 text-base font-mono tracking-widest uppercase mb-8 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          Explora tu estado
        </motion.p>

        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          Exposicion efectiva por estado
        </motion.h2>

        <motion.p
          className="text-[#a1a1a6] text-lg text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          Haz clic en un estado para ver su perfil completo.
        </motion.p>

        {/* State selector dropdown */}
        <div className="mb-8 flex justify-center">
          <select
            className="bg-[#1d1d1f] border border-[#3d3d3f] text-white px-6 py-3 rounded-xl text-base cursor-pointer min-w-[280px]"
            value={selected?.ent_code || ""}
            onChange={(e) => {
              const est = estados.find((s) => s.ent_code === e.target.value);
              setSelected(est || null);
            }}
          >
            <option value="">Selecciona un estado...</option>
            {[...estados]
              .sort((a, b) => a.nombre.localeCompare(b.nombre))
              .map((e) => (
                <option key={e.ent_code} value={e.ent_code}>
                  {e.nombre}
                </option>
              ))}
          </select>
        </div>

        <motion.div
          className="w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <svg ref={svgRef} className="w-full" />
        </motion.div>

        {/* Color legend */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <span className="text-sm text-[#a1a1a6]">Menor exposicion</span>
          <div className="w-48 h-3 rounded-full bg-gradient-to-r from-yellow-200 via-orange-400 to-red-600" />
          <span className="text-sm text-[#a1a1a6]">Mayor exposicion</span>
        </div>

        {/* Tooltip */}
        {tooltip && (
          <div
            className="map-tooltip"
            style={{ left: tooltip.x + 12, top: tooltip.y - 60 }}
          >
            <p className="font-semibold text-white text-base">{tooltip.estado.nombre}</p>
            <p className="text-amber-400 text-sm">
              Exposicion: {(tooltip.estado.exposicion_efectiva * 100).toFixed(1)}%
            </p>
            <p className="text-[#a1a1a6] text-sm">
              Informalidad: {(tooltip.estado.informalidad * 100).toFixed(1)}%
            </p>
          </div>
        )}

        {/* State detail panel */}
        {selected && (
          <motion.div
            className="mt-12 p-8 rounded-2xl bg-[#1d1d1f] border border-[#2d2d2f] max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={selected.ent_code}
          >
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-3xl font-bold">{selected.nombre}</h3>
                <p className="text-[#a1a1a6] text-base">
                  {(selected.poblacion / 1e6).toFixed(1)}M trabajadores ocupados
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-[#a1a1a6] hover:text-white text-2xl leading-none px-2"
              >
                &times;
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <StatCard
                label="Exposicion efectiva"
                value={`${(selected.exposicion_efectiva * 100).toFixed(1)}%`}
                accent
              />
              <StatCard
                label="Informalidad"
                value={`${(selected.informalidad * 100).toFixed(1)}%`}
              />
              <StatCard
                label="Acceso digital"
                value={`${(selected.acceso_digital * 100).toFixed(1)}%`}
              />
              <StatCard
                label="Exp. teorica"
                value={`${(selected.exposicion_teorica * 100).toFixed(1)}%`}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm font-mono text-amber-500 uppercase tracking-wider mb-4">
                  Top ocupaciones por empleo
                </h4>
                {selected.top_ocupaciones.map((o, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center py-3 border-b border-[#2d2d2f] last:border-0"
                  >
                    <span className="text-sm text-white truncate mr-4 flex-1">
                      {o.nombre}
                    </span>
                    <div className="flex gap-3 text-sm shrink-0">
                      <span className="text-amber-400 font-medium">
                        AIOE {(o.aioe * 100).toFixed(0)}%
                      </span>
                      <span className="text-[#a1a1a6]">
                        {(o.empleo / 1000).toFixed(0)}k
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-sm font-mono text-red-400 uppercase tracking-wider mb-4">
                  Mas expuestas a IA
                </h4>
                {selected.top_expuestas.map((o, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center py-3 border-b border-[#2d2d2f] last:border-0"
                  >
                    <span className="text-sm text-white truncate mr-4 flex-1">
                      {o.nombre}
                    </span>
                    <div className="flex gap-3 text-sm shrink-0">
                      <span className="text-red-400 font-medium">
                        AIOE {(o.aioe * 100).toFixed(0)}%
                      </span>
                      <span className="text-[#a1a1a6]">
                        {(o.empleo / 1000).toFixed(0)}k
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="text-center">
      <p className="text-sm text-[#a1a1a6] uppercase tracking-wider mb-1">
        {label}
      </p>
      <p className={`text-2xl font-bold ${accent ? "text-amber-400" : "text-white"}`}>
        {value}
      </p>
    </div>
  );
}
