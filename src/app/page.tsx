"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMarketEngine, SignalState } from "@/hooks/useMarketEngine";
import { ShieldCheck, Activity, Lock, Unlock, ChevronRight } from "lucide-react";

export default function TerminalPage() {
  const [goal, setGoal] = useState<number>(50000);
  const [ltv, setLtv] = useState<number>(5000);
  const [closeRate, setCloseRate] = useState<number>(10);
  const [pplBid, setPplBid] = useState<number>(500);
  const [isForwardLocked, setIsForwardLocked] = useState<boolean>(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);

  const yieldRate = closeRate / 100;

  // The engine
  const { signals, daysToFill, activeAllocations } = useMarketEngine({
    goal,
    pplBid,
    isForwardLocked,
    yieldRate,
  });

  const handleUnlock = () => {
    if (goal > 0 && ltv > 0 && closeRate > 0) {
      setIsUnlocked(true);
    }
  };

  const leadsNeeded = Math.ceil(goal / ltv / yieldRate);

  return (
    <div className="min-h-screen bg-black text-white p-6 font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="mb-12 border-b border-zinc-800 pb-4 flex justify-between items-end">
        <div>
          <h1 className="text-xl font-bold tracking-widest text-zinc-300">
            BULLSEYE
          </h1>
          <p className="text-xs text-zinc-500 tracking-widest font-mono uppercase mt-1">
            Revenue Infrastructure Cluster 01
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-500">SYSTEM ONLINE</span>
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
        {/* Left Column: Controls */}
        <div className="lg:col-span-5 space-y-8">
          {/* Panel 1: Value Mapping */}
          <section className="border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="text-xs uppercase tracking-widest text-zinc-400 mb-6 font-mono border-b border-zinc-800 pb-2">
              01 // Capital Allocation Parameters
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-mono text-zinc-500 mb-1">
                  Target Revenue Goal ($)
                </label>
                <input
                  type="number"
                  value={goal}
                  onChange={(e) => setGoal(Number(e.target.value))}
                  disabled={isUnlocked}
                  className="w-full bg-black border border-zinc-800 px-4 py-3 font-mono text-lg focus:outline-none focus:border-emerald-500 transition-colors disabled:opacity-50"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-500 mb-1">
                    Average LTV ($)
                  </label>
                  <input
                    type="number"
                    value={ltv}
                    onChange={(e) => setLtv(Number(e.target.value))}
                    disabled={isUnlocked}
                    className="w-full bg-black border border-zinc-800 px-4 py-3 font-mono text-lg focus:outline-none focus:border-emerald-500 transition-colors disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-zinc-500 mb-1">
                    Close Rate (%)
                  </label>
                  <input
                    type="number"
                    value={closeRate}
                    onChange={(e) => setCloseRate(Number(e.target.value))}
                    disabled={isUnlocked}
                    className="w-full bg-black border border-zinc-800 px-4 py-3 font-mono text-lg focus:outline-none focus:border-emerald-500 transition-colors disabled:opacity-50"
                  />
                </div>
              </div>

              {!isUnlocked && (
                <button
                  onClick={handleUnlock}
                  className="w-full mt-4 bg-white text-black font-bold py-4 uppercase tracking-widest hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
                >
                  Confirm Unit Economics <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {isUnlocked && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-6 pt-4 border-t border-zinc-800"
              >
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-zinc-500">Required Liquidity:</span>
                  <span className="text-emerald-500">
                    {leadsNeeded} ALLOCATIONS
                  </span>
                </div>
              </motion.div>
            )}
          </section>

          {/* Panel 2: Priority Routing & Lock (Gated) */}
          <div className={`transition-opacity duration-700 ${isUnlocked ? 'opacity-100' : 'opacity-20 pointer-events-none filter blur-sm'}`}>
            <section className="border border-zinc-800 bg-zinc-950 p-6 mb-8 relative overflow-hidden">
              {isForwardLocked && (
                <div className="absolute inset-0 bg-emerald-900/10 pointer-events-none border border-emerald-500/30"></div>
              )}
              <h2 className="text-xs uppercase tracking-widest text-zinc-400 mb-6 font-mono border-b border-zinc-800 pb-2">
                02 // Priority Routing Control
              </h2>

              <div className="mb-8">
                <div className="flex justify-between items-end mb-4">
                  <label className="block text-xs font-mono text-zinc-500">
                    Price Per Allocation Bid (PPL)
                  </label>
                  <div className="text-3xl font-mono text-white">
                    ${pplBid}
                  </div>
                </div>

                <input
                  type="range"
                  min="200"
                  max="1500"
                  step="50"
                  value={pplBid}
                  onChange={(e) => setPplBid(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-xs font-mono text-zinc-600 mt-2">
                  <span>$200 (Slow)</span>
                  <span>$1500 (Aggressive)</span>
                </div>
              </div>

              {/* Contraction Metric */}
              <div className="bg-black border border-zinc-800 p-4 flex items-center justify-between">
                <span className="text-xs font-mono text-zinc-500">Estimated Time to Fill</span>
                <motion.div
                  key={daysToFill}
                  initial={{ scale: 1.1, color: "#f59e0b" }}
                  animate={{ scale: 1, color: "#10b981" }}
                  className="text-4xl font-mono font-bold"
                >
                  {daysToFill} DAYS
                </motion.div>
              </div>
            </section>

            {/* Panel 3: Forward Lock */}
            <section className={`border p-6 transition-colors duration-500 ${isForwardLocked ? 'border-emerald-500 bg-emerald-950/20' : 'border-zinc-800 bg-zinc-950'}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xs uppercase tracking-widest text-emerald-500 font-mono flex items-center gap-2">
                    {isForwardLocked ? <ShieldCheck className="w-4 h-4" /> : <Lock className="w-4 h-4 text-zinc-500" />}
                    Forward Lock Contract
                  </h2>
                  <p className="text-xs text-zinc-500 mt-2 max-w-xs">
                    Pre-purchase allocations to secure senior routing priority over the Spot Market.
                  </p>
                </div>
                <button
                  onClick={() => setIsForwardLocked(!isForwardLocked)}
                  className={`px-4 py-2 text-xs font-mono uppercase tracking-widest transition-colors ${
                    isForwardLocked 
                      ? 'bg-emerald-500 text-black hover:bg-emerald-400' 
                      : 'bg-zinc-800 text-white hover:bg-zinc-700'
                  }`}
                >
                  {isForwardLocked ? 'Locked' : 'Engage Lock'}
                </button>
              </div>
              
              {isForwardLocked && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 pt-4 border-t border-emerald-900/50 flex justify-between font-mono text-xs"
                >
                  <span className="text-zinc-400">Capital Required:</span>
                  <span className="text-emerald-400">${(leadsNeeded * pplBid).toLocaleString()}</span>
                </motion.div>
              )}
            </section>
          </div>
        </div>

        {/* Right Column: Signal Feed */}
        <div className="lg:col-span-7">
          <section className="border border-zinc-800 bg-black h-[800px] flex flex-col">
            <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-950">
              <h2 className="text-xs uppercase tracking-widest text-zinc-400 font-mono flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Live Intent Feed
              </h2>
              <div className="text-xs font-mono text-zinc-600">
                Active Allocations: <span className="text-emerald-500">{activeAllocations}</span>
              </div>
            </div>
            
            <div className="flex-1 overflow-hidden p-4 relative font-mono text-xs">
              {!isUnlocked && (
                <div className="absolute inset-0 z-10 backdrop-blur-md bg-black/50 flex items-center justify-center">
                  <div className="text-center">
                    <Lock className="w-8 h-8 text-zinc-600 mx-auto mb-4" />
                    <p className="text-zinc-400 tracking-widest uppercase">Define Economics to View Market</p>
                  </div>
                </div>
              )}
              
              <div className="flex justify-between text-zinc-600 mb-4 pb-2 border-b border-zinc-900">
                <span className="w-1/3">SIGNAL ID</span>
                <span className="w-1/3 text-right">LTV ESTIMATE</span>
                <span className="w-1/3 text-right">ROUTING STATE</span>
              </div>

              <div className="space-y-2">
                <AnimatePresence>
                  {signals.map((signal) => (
                    <motion.div
                      key={signal.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex justify-between py-3 px-2 border-l-2 ${
                        signal.state === 'ALLOCATED' 
                          ? 'border-emerald-500 bg-emerald-950/30' 
                          : 'border-amber-500 bg-amber-950/10'
                      }`}
                    >
                      <span className="w-1/3 text-zinc-300">{signal.id}</span>
                      <span className="w-1/3 text-right text-zinc-400">
                        ${signal.estimatedValue.toLocaleString()}
                      </span>
                      <span className={`w-1/3 text-right font-bold ${
                        signal.state === 'ALLOCATED' ? 'text-emerald-500' : 'text-amber-500'
                      }`}>
                        {signal.state}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
