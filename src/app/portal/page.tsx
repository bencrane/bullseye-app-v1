"use client";

import { useState } from "react";
import LeadTransferTerminal from "@/components/portal/LeadTransferTerminal";
import FulfillmentStatus from "@/components/portal/FulfillmentStatus";
import CapacityManagement from "@/components/portal/CapacityManagement";
import SurplusAlerts from "@/components/portal/SurplusAlerts";
import { useMarketEngine } from "@/hooks/useMarketEngine";

export default function PortalDashboard() {
  // Hardcoded state for the prototype demo
  const initialCapital = 150000;
  const totalCapacityRequired = 267;
  
  const [pplBid, setPplBid] = useState(800);

  // The engine drives the portal states
  const { signals, daysToFill, activeAllocations } = useMarketEngine({
    goal: 1000000,
    pplBid,
    yieldRate: 0.15,
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 font-mono">
      <header className="flex justify-between items-end border-b border-zinc-900 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Revenue Infrastructure</h1>
          <p className="text-sm text-zinc-500 mt-2">Operational view for TIER_1_HVAC Capacity.</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-emerald-500 uppercase tracking-widest mb-1">System Status</p>
          <div className="flex items-center justify-end gap-2 text-zinc-300 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            ROUTING ACTIVE
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Column: Inbox (Module A) */}
        <div className="xl:col-span-7">
          <LeadTransferTerminal signals={signals} />
        </div>

        {/* Right Column: Monitors & Controls */}
        <div className="xl:col-span-5 space-y-8 flex flex-col h-[600px]">
          {/* Module B */}
          <div className="flex-1">
            <FulfillmentStatus 
              activeAllocations={142 + activeAllocations} // Base + live engine increments
              totalRequired={totalCapacityRequired} 
              capitalDeployed={initialCapital} 
            />
          </div>
          
          {/* Module C */}
          <div className="shrink-0">
            <CapacityManagement 
              pplBid={pplBid} 
              setPplBid={setPplBid} 
              daysToFill={daysToFill} 
            />
          </div>

          {/* Module D */}
          <div className="shrink-0">
            <SurplusAlerts />
          </div>
        </div>
      </div>
    </div>
  );
}
