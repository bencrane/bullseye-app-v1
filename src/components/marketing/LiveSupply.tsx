"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Activity, Radar } from "lucide-react";
import { useMarketEngine } from "@/hooks/useMarketEngine";

export default function LiveSupply() {
  // Use the engine just to generate the feed for the marketing page
  const { signals } = useMarketEngine({ goal: 100000, pplBid: 1000, yieldRate: 0.1 });

  return (
    <section className="border border-zinc-800 bg-[#050505] p-8 md:p-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        <Radar className="w-64 h-64 text-emerald-500 animate-[spin_10s_linear_infinite]" />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center gap-2 text-emerald-500 font-mono text-xs uppercase tracking-widest mb-6">
            <Activity className="w-4 h-4" />
            Live Intent Detection
          </div>
          <h2 className="text-3xl font-bold text-white mb-6">The Pipeline Exists. We Route It To You.</h2>
          <p className="text-zinc-400 leading-relaxed mb-6">
            Our proprietary infrastructure continuously scans the market, identifying high-value targets exhibiting acute intent signals. We don't build your pipeline from scratch; we route an existing, active reservoir directly to your floor.
          </p>
          <div className="text-sm font-mono text-zinc-500">
            <span className="block mb-2">Current System Metrics:</span>
            <ul className="space-y-1">
              <li>{'>'} Processing 14,000+ data nodes daily</li>
              <li>{'>'} 3-tier validation protocol active</li>
              <li>{'>'} Pre-warming active on all Tier 1 segments</li>
            </ul>
          </div>
        </div>

        {/* Live Signal Feed */}
        <div className="bg-black border border-zinc-800 h-[400px] flex flex-col font-mono text-xs">
          <div className="p-4 border-b border-zinc-800 bg-zinc-950 flex justify-between items-center text-zinc-400">
            <span>TARGET_ID</span>
            <span>EST_LTV</span>
            <span>STATUS</span>
          </div>
          <div className="flex-1 overflow-hidden p-4 relative">
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none"></div>
            <div className="space-y-2">
              <AnimatePresence>
                {signals.map((signal) => (
                  <motion.div
                    key={signal.id}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex justify-between py-3 px-2 border-l-2 border-emerald-500 bg-emerald-950/20"
                  >
                    <span className="text-zinc-300">{signal.id}</span>
                    <span className="text-zinc-400">${signal.estimatedValue.toLocaleString()}</span>
                    <span className="text-emerald-500">IDENTIFIED</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
