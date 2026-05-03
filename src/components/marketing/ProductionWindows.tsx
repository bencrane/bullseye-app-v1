"use client";

import { motion } from "framer-motion";
import { ServerCog, ShieldCheck, RefreshCw } from "lucide-react";

export default function ProductionWindows() {
  return (
    <section>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-bold text-white mb-6">Reserved Capacity</h2>
          <p className="text-zinc-400 mb-6 leading-relaxed">
            When you partner with Bullseye, you aren't buying a service—you are pre-paying to spin up our production plant. This reserves dedicated capacity on our outreach infrastructure (direct mail, IVR, cold calling floors), ensuring your sales team is fed consistently on a strict schedule.
          </p>
          <p className="text-zinc-400 leading-relaxed mb-8">
            You dictate the volume required to hit your growth targets, and we lock in the delivery window.
          </p>
          
          <div className="space-y-4 font-mono text-sm">
            <div className="flex items-start gap-3 p-4 border border-emerald-900/50 bg-emerald-950/10">
              <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <strong className="text-emerald-500 block mb-1">Capital Protection</strong>
                <span className="text-zinc-400">100% Refundable on Undelivered Allocations within the window.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 border border-zinc-800 bg-black">
              <RefreshCw className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />
              <div>
                <strong className="text-zinc-300 block mb-1">Continuity Clause</strong>
                <span className="text-zinc-500">Automatic Roll to the Next Production Window (Optional).</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 relative">
          {/* Blueprint Style Diagram */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="border border-zinc-800 bg-[#050505] p-8 font-mono text-xs overflow-hidden relative"
          >
            {/* Grid background for blueprint feel */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#3f3f46 1px, transparent 1px), linear-gradient(90deg, #3f3f46 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-8 text-zinc-500 border-b border-zinc-800 pb-4">
                <ServerCog className="w-4 h-4" />
                <span>SYSTEM_SCHEMATIC // PRODUCTION_CYCLE</span>
              </div>

              <div className="flex justify-between items-center mb-12">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full border-2 border-zinc-800 flex items-center justify-center bg-black text-zinc-400 mb-2">T-0</div>
                  <span className="text-zinc-500">Capital Deployed</span>
                </div>
                <div className="h-px bg-zinc-800 flex-grow mx-4 relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="absolute top-0 left-0 h-full bg-emerald-500"
                  />
                </div>
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full border-2 border-emerald-500 flex items-center justify-center bg-emerald-950/30 text-emerald-500 mb-2">T-14</div>
                  <span className="text-emerald-500">Capacity Engaged</span>
                </div>
                <div className="h-px bg-zinc-800 flex-grow mx-4 relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1.5, delay: 2 }}
                    viewport={{ once: true }}
                    className="absolute top-0 left-0 h-full bg-emerald-500"
                  />
                </div>
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full border-2 border-emerald-500 flex items-center justify-center bg-emerald-950/30 text-emerald-500 mb-2">T-90</div>
                  <span className="text-emerald-500">Target Fulfilled</span>
                </div>
              </div>

              <div className="bg-zinc-950 border border-zinc-800 p-4 text-zinc-400">
                <p>{'>'} STATUS: AWAITING PROVISIONING</p>
                <p>{'>'} SLICE: ALL_TIERS</p>
                <p>{'>'} LOAD_CAPACITY: 100% UTILIZATION</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
