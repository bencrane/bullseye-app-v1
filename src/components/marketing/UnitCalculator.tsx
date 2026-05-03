"use client";

import { useState } from "react";
import { Calculator, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function UnitCalculator() {
  const [goal, setGoal] = useState<number>(1000000);
  const [dealSize, setDealSize] = useState<number>(25000);

  // Simple math for the marketing page. Assume a standard 15% close rate for the demo.
  const assumedCloseRate = 0.15;
  const bridgesRequired = Math.ceil(goal / dealSize / assumedCloseRate);

  return (
    <section className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 mb-6">
          <Calculator className="w-6 h-6 text-zinc-400" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">The Mathematics of Growth</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Stop treating acquisition as a variable expense. Treat it as a mathematical equation. Input your core economics to see the exact allocation load required to hit your target.
        </p>
      </div>

      <div className="bg-black border border-zinc-800 p-8 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <label className="block text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2">
              Annual Revenue Target ($)
            </label>
            <input
              type="number"
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value))}
              className="w-full bg-zinc-950 border border-zinc-800 px-4 py-4 font-mono text-xl focus:outline-none focus:border-emerald-500 transition-colors text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2">
              Average Deal Size / LTV ($)
            </label>
            <input
              type="number"
              value={dealSize}
              onChange={(e) => setDealSize(Number(e.target.value))}
              className="w-full bg-zinc-950 border border-zinc-800 px-4 py-4 font-mono text-xl focus:outline-none focus:border-emerald-500 transition-colors text-white"
            />
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-12 flex flex-col items-center text-center">
          <p className="text-xs font-mono text-emerald-600 uppercase tracking-widest mb-4">
            Required Production Load (Assuming 15% Yield)
          </p>
          <div className="text-6xl md:text-8xl font-bold text-white mb-4">
            {bridgesRequired > 0 ? bridgesRequired.toLocaleString() : "0"}
          </div>
          <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest mb-12">
            Dedicated Bridges (Transfers) Required
          </p>

          <Link 
            href="/provisioning"
            className="bg-white text-black font-bold py-4 px-10 uppercase tracking-widest text-sm hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
          >
            Provision This Capacity <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
