"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useCallback } from "react";
import * as d3 from "d3";
import type { ScatterEstado } from "@/lib/types";

interface Props {
  scatter: ScatterEstado[];
}

export default function ParadoxSection({ scatter }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const draw = useCallback(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const container = svgRef.current.parentElement;
    const totalWidth = container?.clientWidth || 700;
    const width = Math.min(totalWidth, 700);
    const height = Math.min(width * 0.75, 500);
    const margin = { top: 30, right: 30, bottom: 60, left: 70 };
    const w = width - margin.left - margin.right;
    const h = height - margin.top - margin.bottom;

    svg.attr("width", width).attr("height", height);
    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3
      .scaleLinear()
      .domain([0.3, 0.85])
      .range([0, w]);

    const y = d3
      .scaleLinear()
      .domain([0.05, 0.55])
      .range([h, 0]);

    const r = d3
      .scaleSqrt()
      .domain([0, d3.max(scatter, (d) => d.size) || 1])
      .range([4, 30]);

    // Grid lines
    g.selectAll(".grid-x")
      .data(x.ticks(5))
      .join("line")
      .attr("class", "grid-x")
      .attr("x1", (d) => x(d))
      .attr("x2", (d) => x(d))
      .attr("y1", 0)
      .attr("y2", h)
      .attr("stroke", "#1d1d1f")
      .attr("stroke-dasharray", "2,4");

    g.selectAll(".grid-y")
      .data(y.ticks(5))
      .join("line")
      .attr("class", "grid-y")
      .attr("x1", 0)
      .attr("x2", w)
      .attr("y1", (d) => y(d))
      .attr("y2", (d) => y(d))
      .attr("stroke", "#1d1d1f")
      .attr("stroke-dasharray", "2,4");

    // Axes
    g.append("g")
      .attr("transform", `translate(0,${h})`)
      .call(
        d3
          .axisBottom(x)
          .ticks(5)
          .tickFormat((d) => `${(d as number * 100).toFixed(0)}%`)
      )
      .call((g) => g.selectAll("text").attr("fill", "#a1a1a6").attr("font-size", "11px"))
      .call((g) => g.selectAll("line,path").attr("stroke", "#2d2d2f"));

    g.append("g")
      .call(
        d3
          .axisLeft(y)
          .ticks(5)
          .tickFormat((d) => `${(d as number * 100).toFixed(0)}%`)
      )
      .call((g) => g.selectAll("text").attr("fill", "#a1a1a6").attr("font-size", "11px"))
      .call((g) => g.selectAll("line,path").attr("stroke", "#2d2d2f"));

    // Axis labels
    g.append("text")
      .attr("x", w / 2)
      .attr("y", h + 45)
      .attr("text-anchor", "middle")
      .attr("fill", "#a1a1a6")
      .attr("font-size", "13px")
      .text("Tasa de informalidad");

    g.append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -h / 2)
      .attr("y", -50)
      .attr("text-anchor", "middle")
      .attr("fill", "#a1a1a6")
      .attr("font-size", "13px")
      .text("Exposicion efectiva a IA");

    // Bubbles
    const tooltip = d3
      .select(ref.current)
      .append("div")
      .attr("class", "map-tooltip")
      .style("opacity", 0)
      .style("position", "absolute");

    g.selectAll("circle")
      .data(scatter)
      .join("circle")
      .attr("cx", (d) => x(d.x))
      .attr("cy", (d) => y(d.y))
      .attr("r", 0)
      .attr("fill", (d) => {
        const t = (d.x - 0.3) / 0.55;
        return d3.interpolateYlOrRd(0.2 + t * 0.7);
      })
      .attr("fill-opacity", 0.75)
      .attr("stroke", "#000")
      .attr("stroke-width", 0.5)
      .attr("cursor", "pointer")
      .on("mouseenter", function (event, d) {
        d3.select(this).attr("fill-opacity", 1).attr("stroke", "#f59e0b").attr("stroke-width", 2);
        tooltip
          .style("opacity", 1)
          .html(
            `<strong>${d.nombre}</strong><br/>` +
              `Informalidad: ${(d.x * 100).toFixed(1)}%<br/>` +
              `Exposicion: ${(d.y * 100).toFixed(1)}%<br/>` +
              `${(d.size / 1e6).toFixed(1)}M trabajadores`
          )
          .style("left", `${event.offsetX + 15}px`)
          .style("top", `${event.offsetY - 60}px`);
      })
      .on("mouseleave", function () {
        d3.select(this).attr("fill-opacity", 0.75).attr("stroke", "#000").attr("stroke-width", 0.5);
        tooltip.style("opacity", 0);
      })
      .transition()
      .duration(800)
      .delay((_, i) => i * 30)
      .attr("r", (d) => r(d.size));

    // Labels for key states
    const labelStates = [
      "Ciudad de Mexico",
      "Chiapas",
      "Nuevo Leon",
      "Oaxaca",
      "Mexico",
    ];
    g.selectAll(".label")
      .data(scatter.filter((d) => labelStates.includes(d.nombre)))
      .join("text")
      .attr("class", "label")
      .attr("x", (d) => x(d.x))
      .attr("y", (d) => y(d.y) - r(d.size) - 6)
      .attr("text-anchor", "middle")
      .attr("fill", "#f5f5f7")
      .attr("font-size", "11px")
      .attr("font-weight", "500")
      .text((d) =>
        d.nombre === "Ciudad de Mexico"
          ? "CDMX"
          : d.nombre === "Mexico"
            ? "Edo. Mex."
            : d.nombre
      );
  }, [scatter]);

  useEffect(() => {
    if (isInView) draw();
  }, [isInView, draw]);

  useEffect(() => {
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [draw]);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div ref={ref} className="max-w-4xl mx-auto text-center relative">
        <motion.p
          className="text-amber-500 text-sm font-mono tracking-widest uppercase mb-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          La paradoja
        </motion.p>

        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          La informalidad como{" "}
          <span className="bg-gradient-to-r from-amber-400 to-red-500 bg-clip-text text-transparent">
            escudo accidental
          </span>
        </motion.h2>

        <motion.p
          className="text-[#a1a1a6] text-lg max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          A mayor informalidad, menor exposicion a la IA. Pero esa
          &ldquo;proteccion&rdquo; no es virtud &mdash; es exclusion economica.
          Un escudo que tambien es una trampa.
        </motion.p>

        <motion.div
          className="w-full flex justify-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <svg ref={svgRef} />
        </motion.div>

        <motion.p
          className="text-sm text-[#a1a1a6]/60 mt-6"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          Cada burbuja es un estado. El tamano representa su poblacion ocupada.
        </motion.p>
      </div>
    </section>
  );
}
