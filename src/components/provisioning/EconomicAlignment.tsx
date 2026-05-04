"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProvisioningState } from "@/app/portal/provisioning/page";
import { Calculator, ArrowLeft, ArrowRight, Check } from "lucide-react";

interface Props {
  state: ProvisioningState;
  setState: React.Dispatch<React.SetStateAction<ProvisioningState>>;
  onComplete: () => void;
  onBack: () => void;
}

export default function EconomicAlignment({ state, setState, onComplete, onBack }: Props) {
  const [step, setStep] = useState<number>(1);
  const [localTarget, setLocalTarget] = useState<string>("1000000");
  const [localLtv, setLocalLtv] = useState<string>("25000");
  const [localClose, setLocalClose] = useState<string>("15");

  const handleStep1 = () => {
    setState((prev) => ({
      ...prev,
      economics: { ...prev.economics, target: Number(localTarget) },
    }));
    setStep(2);
  };

  const handleStep2 = () => {
    setState((prev) => ({
      ...prev,
      economics: { ...prev.economics, ltv: Number(localLtv), closeRate: Number(localClose) },
    }));
    setStep(3);
  };

  const bridgesRequired = Math.ceil(
    Number(localTarget) / Number(localLtv) / (Number(localClose) / 100)
  );

  return (
    <div className="flex flex-col h-full font-mono">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-xl text-zinc-300">03 // ECONOMIC ALIGNMENT</h2>
          <p className="text-sm text-zinc-500 mt-1">
            Map your unit economics to derive the required Allocation Load.
          </p>
        </div>
        <button onClick={onBack} className="text-zinc-500 hover:text-white transition-colors flex items-center gap-1 text-sm uppercase">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
      </div>

      <div className="flex-grow space-y-6">
        {/* Step A: Revenue Target */}
        <div className={`p-6 border transition-colors ${step >= 1 ? 'border-zinc-700 bg-black' : 'border-zinc-900 opacity-50'}`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm text-zinc-400">Step A: Revenue Target</h3>
            {step > 1 && <Check className="w-4 h-4 text-emerald-500" />}
          </div>
          <div className="flex gap-4">
            <input
              type="number"
              value={localTarget}
              onChange={(e) => setLocalTarget(e.target.value)}
              disabled={step > 1}
              className="bg-zinc-950 border border-zinc-800 px-4 py-3 flex-grow text-lg focus:outline-none focus:border-emerald-500 disabled:opacity-50"
            />
            {step === 1 && (
              <button
                onClick={handleStep1}
                className="bg-zinc-800 text-white px-6 uppercase text-sm hover:bg-zinc-700 transition-colors"
              >
                Initialize
              </button>
            )}
          </div>
        </div>

        {/* Step B: Unit Economics */}
        <AnimatePresence>
          {step >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-6 border transition-colors ${step >= 2 ? 'border-zinc-700 bg-black' : 'border-zinc-900 opacity-50'}`}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm text-zinc-400">Step B: Unit Economic Mapping</h3>
                {step > 2 && <Check className="w-4 h-4 text-emerald-500" />}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-500 mb-1">Average LTV ($)</label>
                  <input
                    type="number"
                    value={localLtv}
                    onChange={(e) => setLocalLtv(e.target.value)}
                    disabled={step > 2}
                    className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 text-lg focus:outline-none focus:border-emerald-500 disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-500 mb-1">Close Rate (%)</label>
                  <div className="flex gap-4">
                    <input
                      type="number"
                      value={localClose}
                      onChange={(e) => setLocalClose(e.target.value)}
                      disabled={step > 2}
                      className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 text-lg focus:outline-none focus:border-emerald-500 disabled:opacity-50"
                    />
                    {step === 2 && (
                      <button
                        onClick={handleStep2}
                        className="bg-zinc-800 text-white px-6 uppercase text-sm hover:bg-zinc-700 transition-colors"
                      >
                        Calculate
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step C: The Reveal */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 border border-emerald-900/50 bg-emerald-950/10 text-center"
            >
              <h3 className="text-xs text-emerald-500 uppercase tracking-widest mb-2">Allocation Load Derived</h3>
              <div className="text-4xl text-white font-bold mb-2">
                {bridgesRequired.toLocaleString()} <span className="text-lg text-zinc-500">TRANSFERS REQUIRED</span>
              </div>
              <p className="text-xs text-zinc-400">
                To reach ${Number(localTarget).toLocaleString()} Target Revenue at {localClose}% yield.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={onComplete}
          disabled={step < 3}
          className="bg-white text-black font-bold py-3 px-8 uppercase tracking-widest text-sm hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Proceed to Terminal <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
