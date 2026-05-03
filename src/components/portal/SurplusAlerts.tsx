"use client";

import { Zap } from "lucide-react";
import { useState } from "react";

export default function SurplusAlerts() {
  const [claimed, setClaimed] = useState(false);

  return (
    <div className={`border p-6 transition-colors duration-500 ${claimed ? 'border-zinc-800 bg-[#050505]' : 'border-emerald-900/50 bg-emerald-950/20'}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {!claimed && <Zap className="w-5 h-5 text-emerald-500" />}
          <h2 className={`text-lg font-bold ${claimed ? 'text-zinc-400' : 'text-emerald-500'}`}>
            System Surge Detected
          </h2>
        </div>
        {!claimed && (
          <span className="text-[10px] bg-emerald-500 text-black px-2 py-0.5 font-bold uppercase tracking-widest">
            Bonus Liquidity
          </span>
        )}
      </div>

      <p className="text-sm text-zinc-400 mb-6">
        {claimed 
          ? "Surplus claimed. 12 additional allocations have been added to your queue at the locked-in price."
          : "Our infrastructure is generating 12 extra transfers in your active territory this hour. You have first right of refusal to claim this volume at your current fixed rate."
        }
      </p>

      {!claimed && (
        <button 
          onClick={() => setClaimed(true)}
          className="w-full bg-emerald-600 hover:bg-emerald-500 text-black py-3 font-bold uppercase tracking-widest text-xs transition-colors flex justify-center items-center gap-2"
        >
          Claim Surplus Allocations
        </button>
      )}
    </div>
  );
}
