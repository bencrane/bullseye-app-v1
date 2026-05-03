"use client";

import { motion } from "framer-motion";

interface Props {
  pplBid: number;
  setPplBid: (val: number) => void;
  daysToFill: number | string;
}

export default function CapacityManagement({ pplBid, setPplBid, daysToFill }: Props) {
  const isAccelerated = pplBid > 800;

  return (
    <div className="border border-zinc-800 bg-[#050505] p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white">Capacity Management</h2>
        <p className="text-xs text-zinc-500 uppercase tracking-widest mt-1">Active Slice: TIER_1_HVAC</p>
      </div>

      <div className="bg-black border border-zinc-800 p-6">
        <div className="flex justify-between items-end mb-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-widest mb-1">
              Priority Level (Target Fulfillment Rate)
            </label>
            <div className={`text-xs uppercase tracking-widest ${isAccelerated ? 'text-emerald-500' : 'text-zinc-400'}`}>
              {isAccelerated ? "High Priority Routing" : "Standard Priority"}
            </div>
          </div>
          <div className="text-2xl text-white font-mono">
            ${pplBid}
          </div>
        </div>

        <input
          type="range"
          min="200"
          max="2500"
          step="50"
          value={pplBid}
          onChange={(e) => setPplBid(Number(e.target.value))}
          className="w-full h-2 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />

        <div className="flex justify-between items-center mt-6 pt-6 border-t border-zinc-900">
          <span className="text-xs text-zinc-500 uppercase tracking-widest">Estimated Time to Completion</span>
          <motion.span 
            key={daysToFill}
            initial={{ scale: 1.1, color: "#ffffff" }}
            animate={{ scale: 1, color: "#10b981" }}
            className="text-xl font-bold text-emerald-500 font-mono"
          >
            {daysToFill} DAYS
          </motion.span>
        </div>
      </div>
    </div>
  );
}
