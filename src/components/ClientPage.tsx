"use client";

import { useEffect, useState } from "react";
import type { DashboardData } from "@/lib/types";
import Hero from "./Hero";
import ContextSection from "./ContextSection";
import InformalitySection from "./InformalitySection";
import DigitalGapSection from "./DigitalGapSection";
import FormulaSection from "./FormulaSection";
import MapSection from "./MapSection";
import ParadoxSection from "./ParadoxSection";
import FuturesSection from "./FuturesSection";
import Footer from "./Footer";

export default function ClientPage() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    fetch("/data/dashboard.json")
      .then((r) => r.json())
      .then(setData);
  }, []);

  if (!data) return null;

  return (
    <main className="bg-black">
      <Hero />
      <ContextSection />
      <InformalitySection
        nacional={data.nacional}
        brecha={data.brecha_digital}
      />
      <DigitalGapSection brecha={data.brecha_digital} />
      <FormulaSection nacional={data.nacional} />
      <MapSection estados={data.estados} />
      <ParadoxSection scatter={data.scatter_estados} />
      <FuturesSection />
      <Footer />
    </main>
  );
}
