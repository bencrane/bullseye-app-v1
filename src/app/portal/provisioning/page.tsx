"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Server, ChevronRight, CheckCircle2 } from "lucide-react";
import AudienceGallery from "@/components/provisioning/AudienceGallery";
import ConfigurationAgent from "@/components/provisioning/ConfigurationAgent";
import EconomicAlignment from "@/components/provisioning/EconomicAlignment";
import ExecutionTerminal from "@/components/provisioning/ExecutionTerminal";

export type ProvisioningState = {
  selectedSlice: { id: string; name: string; density: number } | null;
  config: { geo: string | null; floor: string | null; trigger: string | null };
  economics: { target: number; ltv: number; closeRate: number };
};

export default function ProvisioningPage() {
  const [stage, setStage] = useState<number>(1);
  const [provState, setProvState] = useState<ProvisioningState>({
    selectedSlice: null,
    config: { geo: null, floor: null, trigger: null },
    economics: { target: 0, ltv: 0, closeRate: 0 },
  });

  const nextStage = () => setStage((s) => Math.min(4, s + 1));
  const prevStage = () => setStage((s) => Math.max(1, s - 1));

  // Determine supply projection based on current state
  const baseDensity = provState.selectedSlice?.density || 0;
  const geoMultiplier = provState.config.geo ? 0.6 : 1;
  const floorMultiplier = provState.config.floor ? 0.8 : 1;
  const currentDensity = Math.floor(baseDensity * geoMultiplier * floorMultiplier);

  const stages = [
    { id: 1, title: "Audience Selection" },
    { id: 2, title: "System Configuration" },
    { id: 3, title: "Economic Alignment" },
    { id: 4, title: "Execution Terminal" },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-6 font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="mb-12 border-b border-zinc-800 pb-4 flex justify-between items-end">
        <div>
          <h1 className="text-xl font-bold tracking-widest text-zinc-300 flex items-center gap-2">
            <Server className="w-5 h-5 text-emerald-500" />
            PROVISIONING TERMINAL
          </h1>
          <p className="text-xs text-zinc-500 tracking-widest font-mono uppercase mt-1">
            Infrastructure Setup Protocol
          </p>
        </div>
        
        {/* Stage Progress Tracker */}
        <div className="flex gap-4 font-mono text-xs hidden md:flex">
          {stages.map((s) => (
            <div key={s.id} className={`flex items-center gap-2 ${stage >= s.id ? 'text-emerald-500' : 'text-zinc-600'}`}>
              <span>{stage > s.id ? <CheckCircle2 className="w-3 h-3" /> : `0${s.id}`}</span>
              <span className={stage === s.id ? 'text-zinc-200' : ''}>{s.title}</span>
              {s.id !== 4 && <ChevronRight className="w-3 h-3 text-zinc-800" />}
            </div>
          ))}
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
        {/* Left Column: Active Stage */}
        <div className="lg:col-span-8 min-h-[600px] border border-zinc-800 bg-zinc-950/50 p-6 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {stage === 1 && (
                <AudienceGallery
                  state={provState}
                  setState={setProvState}
                  onComplete={nextStage}
                />
              )}
              {stage === 2 && (
                <ConfigurationAgent
                  state={provState}
                  setState={setProvState}
                  onComplete={nextStage}
                  onBack={prevStage}
                />
              )}
              {stage === 3 && (
                <EconomicAlignment
                  state={provState}
                  setState={setProvState}
                  onComplete={nextStage}
                  onBack={prevStage}
                />
              )}
              {stage === 4 && (
                <ExecutionTerminal
                  state={provState}
                  onBack={prevStage}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Column: Persistent Projection Sidebar */}
        <div className="lg:col-span-4">
          <section className="border border-zinc-800 bg-black p-6 sticky top-6">
            <h2 className="text-xs uppercase tracking-widest text-zinc-400 font-mono border-b border-zinc-800 pb-2 mb-6">
              Supply Projection
            </h2>

            <div className="space-y-6">
              {/* Slice Selected */}
              <div>
                <p className="text-xs text-zinc-600 font-mono mb-1">Target Slice</p>
                <p className="font-mono text-sm text-emerald-400">
                  {provState.selectedSlice ? provState.selectedSlice.name : "AWAITING SELECTION"}
                </p>
              </div>

              {/* Density */}
              <div>
                <p className="text-xs text-zinc-600 font-mono mb-1">Total Addressable Signal</p>
                <div className="text-xl font-mono text-zinc-400 mb-4">
                  {stage === 1 && !provState.selectedSlice ? "----" : baseDensity.toLocaleString()} <span className="text-xs">UNITS</span>
                </div>
                
                <p className="text-xs text-emerald-600 font-mono mb-1">Milled Intent (Production Ready)</p>
                <div className="text-3xl font-mono text-emerald-500">
                  {stage === 1 && !provState.selectedSlice ? "----" : currentDensity.toLocaleString()} <span className="text-sm text-emerald-700">UNITS</span>
                </div>
              </div>

              {/* Config status */}
              <div className="border-t border-zinc-900 pt-4">
                <p className="text-xs text-zinc-600 font-mono mb-2">Configuration State</p>
                <ul className="text-xs font-mono space-y-2">
                  <li className="flex justify-between">
                    <span className="text-zinc-500">Geo Scope:</span>
                    <span className={provState.config.geo ? "text-emerald-500" : "text-amber-500"}>
                      {provState.config.geo || "PENDING"}
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-zinc-500">Power Floor:</span>
                    <span className={provState.config.floor ? "text-emerald-500" : "text-amber-500"}>
                      {provState.config.floor || "PENDING"}
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-zinc-500">Risk Trigger:</span>
                    <span className={provState.config.trigger ? "text-emerald-500" : "text-amber-500"}>
                      {provState.config.trigger || "PENDING"}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Economics (Shows in Stage 3+) */}
              <AnimatePresence>
                {stage >= 3 && provState.economics.target > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="border-t border-zinc-900 pt-4 overflow-hidden"
                  >
                    <p className="text-xs text-zinc-600 font-mono mb-2">Economic Load</p>
                    <div className="text-sm font-mono text-zinc-300">
                      Target: ${provState.economics.target.toLocaleString()}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
