"use client";

import { MarketSignal } from "@/hooks/useMarketEngine";
import { Phone, Calendar, CheckCircle, XCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function LeadTransferTerminal({ signals }: { signals: MarketSignal[] }) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="border border-zinc-800 bg-[#050505] p-6 h-[600px] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Lead Transfer Terminal</h2>
          <p className="text-xs text-zinc-500 uppercase tracking-widest mt-1">Incoming Transfers</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-emerald-500 bg-emerald-950/20 border border-emerald-900/50 px-2 py-1">
          <span className="relative flex h-2 w-2">
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          SECURE CONNECTION
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-4">
        {signals.map((signal) => {
            const secondsAgo = Math.floor((now - signal.timestamp) / 1000);
            return (
              <div
                key={signal.id}
                className="border border-zinc-800 bg-black p-4 flex flex-col gap-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-emerald-500 text-sm font-bold block mb-1">Lead Profile & Intent Trigger</span>
                    <span className="text-xs text-zinc-500 uppercase tracking-widest">Trigger: 14-Day Insurance Lapse | LTV: ${signal.estimatedValue.toLocaleString()}</span>
                  </div>
                  <div className="text-xs text-zinc-400 font-mono text-right">
                    Transferred<br/>
                    {secondsAgo}s ago
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs py-2 uppercase tracking-widest transition-colors">
                    <Phone className="w-3 h-3" /> Contacted
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs py-2 uppercase tracking-widest transition-colors">
                    <Calendar className="w-3 h-3" /> Meeting Scheduled
                  </button>
                  <button className="w-10 flex items-center justify-center bg-emerald-950/20 hover:bg-emerald-950/40 border border-emerald-900/50 text-emerald-500 transition-colors">
                    <CheckCircle className="w-3 h-3" />
                  </button>
                  <button className="w-10 flex items-center justify-center bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-500 transition-colors">
                    <XCircle className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        {signals.length === 0 && (
          <div className="text-center text-zinc-600 text-sm py-12">
            Awaiting Transfers...
          </div>
        )}
      </div>
    </div>
  );
}
