"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProvisioningState } from "@/app/portal/provisioning/page";
import { Terminal, ArrowLeft, ArrowRight } from "lucide-react";

interface Props {
  state: ProvisioningState;
  setState: React.Dispatch<React.SetStateAction<ProvisioningState>>;
  onComplete: () => void;
  onBack: () => void;
}

type QuestionId = "geo" | "floor" | "trigger";

interface PromptConfig {
  id: QuestionId;
  question: string;
  options: { label: string; value: string }[];
}

const PROMPTS: PromptConfig[] = [
  {
    id: "geo",
    question: "> Define Geographic Scope Constraint:",
    options: [
      { label: "Nationwide (All 50 States)", value: "NATIONWIDE" },
      { label: "Sunbelt Regional (TX, FL, AZ)", value: "SUNBELT_ONLY" },
      { label: "Hyper-Local (Single State)", value: "HYPER_LOCAL" },
    ],
  },
  {
    id: "floor",
    question: "> Specify Power Unit / Asset Floor:",
    options: [
      { label: "Micro (1-3 Units)", value: "MICRO_ASSETS" },
      { label: "Standard (4-10 Units)", value: "STANDARD_FLEET" },
      { label: "Enterprise (11+ Units)", value: "ENTERPRISE" },
    ],
  },
  {
    id: "trigger",
    question: "> Identify Risk Signal Trigger:",
    options: [
      { label: "High Insurance Premium Renewal", value: "RENEWAL_SPIKE" },
      { label: "Recent Equipment Financing", value: "NEW_DEBT" },
      { label: "Safety Audit Violation", value: "AUDIT_FLAG" },
    ],
  },
];

export default function ConfigurationAgent({ state, setState, onComplete, onBack }: Props) {
  const [currentPromptIdx, setCurrentPromptIdx] = useState(0);
  const [logs, setLogs] = useState<{ type: "system" | "user"; text: string }[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Initialize first prompt
  useEffect(() => {
    if (logs.length === 0) {
      setLogs([{ type: "system", text: "Initializing System Configuration..." }]);
      setTimeout(() => {
        setLogs((prev) => [...prev, { type: "system", text: PROMPTS[0].question }]);
      }, 800);
    }
  }, [logs.length]);

  // Auto scroll
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs, currentPromptIdx]);

  const handleSelection = (option: { label: string; value: string }) => {
    const currentPrompt = PROMPTS[currentPromptIdx];
    
    // Log user input
    setLogs((prev) => [...prev, { type: "user", text: option.value }]);
    
    // Update global state
    setState((prev) => ({
      ...prev,
      config: {
        ...prev.config,
        [currentPrompt.id]: option.value,
      },
    }));

    if (currentPromptIdx < PROMPTS.length - 1) {
      // Next prompt
      setTimeout(() => {
        setLogs((prev) => [...prev, { type: "system", text: PROMPTS[currentPromptIdx + 1].question }]);
        setCurrentPromptIdx((prev) => prev + 1);
      }, 600);
    } else {
      // Finished
      setTimeout(() => {
        setLogs((prev) => [...prev, { type: "system", text: "Configuration complete. Density projection finalized." }]);
        setCurrentPromptIdx(999); // hide options
      }, 600);
    }
  };

  const isComplete = currentPromptIdx >= PROMPTS.length;

  return (
    <div className="flex flex-col h-full font-mono">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl text-zinc-300">02 // SYSTEM CONFIGURATION</h2>
          <p className="text-sm text-zinc-500 mt-1">
            Refine the slice via CLI input.
          </p>
        </div>
        <button onClick={onBack} className="text-zinc-500 hover:text-white transition-colors flex items-center gap-1 text-sm uppercase">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
      </div>

      <div className="flex-grow flex flex-col bg-black border border-zinc-800 rounded-sm overflow-hidden mt-4">
        {/* Terminal Header */}
        <div className="bg-zinc-900 border-b border-zinc-800 p-2 flex items-center gap-2 text-xs text-zinc-500">
          <Terminal className="w-4 h-4" />
          <span>bullseye-config.exe</span>
        </div>

        {/* Terminal Body */}
        <div className="p-4 flex-grow overflow-y-auto space-y-3 text-sm">
          {logs.map((log, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              key={idx}
              className={`${log.type === "user" ? "text-emerald-400" : "text-zinc-300"}`}
            >
              {log.type === "user" ? <span className="text-zinc-600 mr-2">$</span> : null}
              {log.text}
            </motion.div>
          ))}
          
          {/* Active Prompt Options */}
          {!isComplete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 space-y-2 pt-4"
            >
              <div className="text-xs text-zinc-500 mb-2 uppercase">Select Input:</div>
              <div className="flex flex-wrap gap-3">
                {PROMPTS[currentPromptIdx].options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleSelection(opt)}
                    className="border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 hover:border-emerald-500 text-zinc-300 px-4 py-2 text-xs transition-colors"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={onComplete}
          disabled={!isComplete}
          className="bg-white text-black font-bold py-3 px-8 uppercase tracking-widest text-sm hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Align Economics <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
