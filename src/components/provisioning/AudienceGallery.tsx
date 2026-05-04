"use client";

import { motion } from "framer-motion";
import { ProvisioningState } from "@/app/portal/provisioning/page";
import { Activity, ShieldAlert, Cpu } from "lucide-react";

interface Props {
  state: ProvisioningState;
  setState: React.Dispatch<React.SetStateAction<ProvisioningState>>;
  onComplete: () => void;
}

const DUMMY_SLICES = [
  {
    id: "tx-motor",
    name: "Tier 1: Texas Motor Carriers",
    density: 2450,
    timeToFill: "12-18",
    safetyDelta: "HIGH",
    desc: "O/O and small fleets (1-5 units) with active MC numbers operating intra/inter-state.",
  },
  {
    id: "fl-roofing",
    name: "Tier 2: FL Coastal Roofing",
    density: 1820,
    timeToFill: "25-40",
    safetyDelta: "MEDIUM",
    desc: "Licensed roofing contractors in coastal impact zones with $1M+ gross receipts.",
  },
  {
    id: "ny-hvac",
    name: "Tier 1: NY/NJ Commercial HVAC",
    density: 890,
    timeToFill: "5-10",
    safetyDelta: "CRITICAL",
    desc: "Union/Non-union commercial HVAC installers focusing on high-rise retrofits.",
  },
  {
    id: "ca-solar",
    name: "Tier 3: CA Solar Installers",
    density: 4100,
    timeToFill: "40-60",
    safetyDelta: "LOW",
    desc: "Residential solar installation companies heavily impacted by NEM 3.0 policy shifts.",
  },
];

export default function AudienceGallery({ state, setState, onComplete }: Props) {
  const handleSelect = (slice: typeof DUMMY_SLICES[0]) => {
    setState((prev) => ({
      ...prev,
      selectedSlice: { id: slice.id, name: slice.name, density: slice.density },
    }));
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mb-6">
        <h2 className="text-xl font-mono text-zinc-300">01 // AUDIENCE SELECTION</h2>
        <p className="text-sm text-zinc-500 font-mono mt-2">
          Select a pre-composed market slice to establish the baseline inventory density.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow content-start">
        {DUMMY_SLICES.map((slice) => {
          const isSelected = state.selectedSlice?.id === slice.id;
          return (
            <motion.button
              key={slice.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(slice)}
              className={`text-left p-4 border transition-colors ${
                isSelected
                  ? "border-emerald-500 bg-emerald-950/20"
                  : "border-zinc-800 bg-black hover:border-zinc-600"
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className={`font-mono text-sm ${isSelected ? "text-emerald-400" : "text-zinc-300"}`}>
                  {slice.name}
                </h3>
                {isSelected && <Activity className="w-4 h-4 text-emerald-500" />}
              </div>
              <p className="text-xs text-zinc-500 mb-4 h-10">{slice.desc}</p>
              
              <div className="grid grid-cols-2 gap-2 text-xs font-mono border-t border-zinc-900 pt-3">
                <div>
                  <span className="text-zinc-600 block text-[10px]">INVENTORY</span>
                  <span className="text-zinc-300">{slice.density.toLocaleString()} units</span>
                </div>
                <div>
                  <span className="text-zinc-600 block text-[10px]">TIME TO FULFILLMENT</span>
                  <span className="text-zinc-300">{slice.timeToFill} days</span>
                </div>
                <div className="col-span-2 flex items-center gap-1 mt-1">
                  <ShieldAlert className="w-3 h-3 text-amber-500" />
                  <span className="text-amber-500 text-[10px]">SAFETY DELTA: {slice.safetyDelta}</span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={onComplete}
          disabled={!state.selectedSlice}
          className="bg-white text-black font-bold py-3 px-8 uppercase tracking-widest text-sm hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Initialize Configuration <Cpu className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
