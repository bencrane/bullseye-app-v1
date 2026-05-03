"use client";

import { motion } from "framer-motion";

interface Props {
  activeAllocations: number;
  totalRequired: number;
  capitalDeployed: number;
}

export default function FulfillmentStatus({ activeAllocations, totalRequired, capitalDeployed }: Props) {
  const fillPercentage = Math.min(100, Math.round((activeAllocations / totalRequired) * 100));
  const remainingLiquidity = capitalDeployed - (activeAllocations * (capitalDeployed / totalRequired));

  return (
    <div className="border border-zinc-800 bg-[#050505] p-6 h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white">Fulfillment Status</h2>
        <p className="text-xs text-zinc-500 uppercase tracking-widest mt-1">Pipeline Fulfillment</p>
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-end mb-2 text-sm">
            <span className="text-zinc-400">Volume Fulfillment</span>
            <span 
              className="text-emerald-500 font-bold uppercase"
            >
              {activeAllocations} / {totalRequired} Transfers Completed
            </span>
          </div>
          <div className="h-2 bg-zinc-900 w-full relative overflow-hidden mb-8">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${fillPercentage}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border border-zinc-800 bg-black">
              <span className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Delivery Pacing</span>
              <span className="text-sm text-emerald-500 font-bold uppercase">Aligned With Target</span>
            </div>
            <div className="p-4 border border-zinc-800 bg-black">
              <span className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Committed Capital</span>
              <span 
                className="text-sm text-white font-mono"
              >
                ${Math.max(0, remainingLiquidity).toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-zinc-900 text-xs text-zinc-500">
          * Refunds are automatically triggered for unfilled capacity at T-90.
        </div>
      </div>
    </div>
  );
}
