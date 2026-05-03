"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ProvisioningState } from "@/app/provisioning/page";
import { ArrowLeft, ShieldCheck, RefreshCw, Zap } from "lucide-react";
import { useMarketEngine } from "@/hooks/useMarketEngine";

interface Props {
  state: ProvisioningState;
  onBack: () => void;
}

export default function ExecutionTerminal({ state, onBack }: Props) {
  const [pplBid, setPplBid] = useState<number>(800);
  const [isExecuting, setIsExecuting] = useState(false);

  const yieldRate = state.economics.closeRate > 0 ? state.economics.closeRate / 100 : 0.1;
  const bridgesRequired = Math.ceil(
    state.economics.target / state.economics.ltv / yieldRate
  );

  const { daysToFill, isLowPriority } = useMarketEngine({
    goal: state.economics.target,
    pplBid,
    yieldRate,
  });

  const capitalRequired = bridgesRequired * pplBid;

  return (
    <div className="flex flex-col h-full font-mono">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl text-zinc-300">04 // EXECUTION TERMINAL</h2>
          <p className="text-sm text-zinc-500 mt-1">
            Provision capacity in the production pipeline.
          </p>
        </div>
        <button onClick={onBack} className="text-zinc-500 hover:text-white transition-colors flex items-center gap-1 text-sm uppercase">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
      </div>

      <div className="flex-grow space-y-8">
        {/* Production Throttle */}
        <div className={`p-6 border transition-colors duration-500 ${isLowPriority ? 'border-amber-500 bg-amber-950/10' : 'border-emerald-500 bg-emerald-950/10'} relative overflow-hidden`}>
          
          <div className="flex justify-between items-end mb-4 relative z-10">
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-widest mb-1">
                Production Velocity Command (PPL)
              </label>
              {isLowPriority ? (
                <div className="text-xs text-amber-500 uppercase flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </span>
                  Low Priority: Delivery window may exceed 90 days.
                </div>
              ) : (
                <div className="text-xs text-emerald-500 uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  Senior Priority Confirmed
                </div>
              )}
            </div>
            <div className="text-3xl text-white">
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
            className={`w-full h-2 bg-zinc-800 rounded-lg appearance-none relative z-10 cursor-pointer ${isLowPriority ? 'accent-amber-500' : 'accent-emerald-500'}`}
          />
          <div className="flex justify-between text-xs text-zinc-600 mt-2 relative z-10">
            <span>$200 (Minimum)</span>
            <span>$2500 (Maximum Override)</span>
          </div>

          {/* Time Contraction */}
          <div className="mt-8 p-4 border border-zinc-800 bg-black flex justify-between items-center relative z-10">
            <span className="text-xs text-zinc-500 uppercase">Estimated Delivery Window</span>
            <motion.div
              key={daysToFill}
              initial={{ scale: 1.1, color: "#ffffff" }}
              animate={{ scale: 1, color: isLowPriority ? "#f59e0b" : "#10b981" }}
              className={`text-3xl font-bold ${isLowPriority ? 'text-amber-500' : 'text-emerald-500'}`}
            >
              {daysToFill} DAYS
            </motion.div>
          </div>
        </div>
      </div>

      {/* Lock Execution & Hedge */}
      <div className="mt-8 pt-6 border-t border-zinc-800">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
          <div>
            <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Total Capital Requirement</div>
            <div className="text-3xl font-bold text-white mb-4">
              ${capitalRequired.toLocaleString()}
            </div>
            
            {/* The Hedge */}
            <div className="space-y-2">
              <div className="flex items-start gap-2 text-xs text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span><strong className="text-zinc-300">Capital Protection:</strong> 100% Refundable on Undelivered Allocations.</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-zinc-400">
                <RefreshCw className="w-4 h-4 text-emerald-500 shrink-0" />
                <span><strong className="text-zinc-300">Continuity Clause:</strong> Automatic Roll to Next Production Window (Optional).</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => setIsExecuting(true)}
            className="group relative w-full bg-emerald-600 hover:bg-emerald-500 text-black py-5 px-6 font-bold uppercase tracking-widest text-sm transition-all overflow-hidden flex items-center justify-center gap-3"
          >
            {/* Scan-line pulse effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[scan_2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"></div>
            <Zap className="w-5 h-5" />
            {isExecuting ? "EXECUTING ORDER..." : "EXECUTE PRODUCTION ORDER"}
          </button>
        </div>
      </div>
    </div>
  );
}
