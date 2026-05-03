"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

export default function EconomicInversion() {
  return (
    <section>
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">The Infrastructure Difference</h2>
        <p className="text-zinc-400 max-w-2xl">
          Sales teams are idling because they are chasing stale data and low-intent "leads." Stop buying effort from agencies. Start provisioning guaranteed capacity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono">
        {/* The Agency Model */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-zinc-800 bg-zinc-950 p-8"
        >
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-zinc-800">
            <div className="w-8 h-8 rounded bg-zinc-900 flex items-center justify-center">
              <X className="w-4 h-4 text-zinc-500" />
            </div>
            <h3 className="text-lg text-zinc-300 uppercase tracking-widest">The Agency Model</h3>
          </div>
          
          <ul className="space-y-6 text-sm text-zinc-500">
            <li className="flex flex-col gap-1">
              <span className="text-zinc-400 uppercase tracking-widest text-xs">Volume Output</span>
              <span>Unpredictable monthly lead flow dependent on campaign variance.</span>
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-zinc-400 uppercase tracking-widest text-xs">Asset Quality</span>
              <span>Shared leads sold to multiple competitors. Low intent.</span>
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-zinc-400 uppercase tracking-widest text-xs">Cost Structure</span>
              <span>Retainers + ad spend. Variable Customer Acquisition Cost.</span>
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-zinc-400 uppercase tracking-widest text-xs">Sales Utilization</span>
              <span>Wasted hours prospecting, dialing dead numbers, and following up.</span>
            </li>
          </ul>
        </motion.div>

        {/* Bullseye Infrastructure */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="border border-emerald-900/50 bg-black p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
          
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-zinc-800 relative z-10">
            <div className="w-8 h-8 rounded bg-emerald-950/30 flex items-center justify-center border border-emerald-900/50">
              <Check className="w-4 h-4 text-emerald-500" />
            </div>
            <h3 className="text-lg text-emerald-500 uppercase tracking-widest font-bold">Bullseye Infrastructure</h3>
          </div>
          
          <ul className="space-y-6 text-sm text-zinc-300 relative z-10">
            <li className="flex flex-col gap-1">
              <span className="text-emerald-600 uppercase tracking-widest text-xs">Volume Output</span>
              <span>Locked-in volume delivered within guaranteed production windows.</span>
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-emerald-600 uppercase tracking-widest text-xs">Asset Quality</span>
              <span>100% exclusive, pre-vetted transfers milled from our proprietary reservoir.</span>
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-emerald-600 uppercase tracking-widest text-xs">Cost Structure</span>
              <span>Fixed Price Per Allocation. Deterministic Cost of Acquisition.</span>
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-emerald-600 uppercase tracking-widest text-xs">Sales Utilization</span>
              <span>100% focused on closing. Zero prospecting. Scheduled appointments.</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
