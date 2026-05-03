"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/marketing/Navigation";
import Hero from "@/components/marketing/Hero";
import EconomicInversion from "@/components/marketing/EconomicInversion";
import ProductionWindows from "@/components/marketing/ProductionWindows";
import LiveSupply from "@/components/marketing/LiveSupply";
import UnitCalculator from "@/components/marketing/UnitCalculator";

export default function MarketingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-6 pb-24">
        <Hero />
        
        <div className="mt-32 space-y-40">
          <EconomicInversion />
          <ProductionWindows />
          <LiveSupply />
          <UnitCalculator />
        </div>
      </main>

      <footer className="border-t border-zinc-900 py-12 mt-32 text-center text-zinc-600 text-sm font-mono">
        &copy; {new Date().getFullYear()} Bullseye Market Infrastructure. All rights reserved.
      </footer>
    </div>
  );
}
