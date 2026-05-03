"use client";

import LeadTransferTerminal from "@/components/portal/LeadTransferTerminal";
import { useMarketEngine } from "@/hooks/useMarketEngine";

export default function InboxPage() {
  const { signals } = useMarketEngine({
    goal: 1000000,
    pplBid: 800,
    yieldRate: 0.15,
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 font-mono h-full flex flex-col">
      <header className="flex justify-between items-end border-b border-zinc-900 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Expanded Inbox</h1>
          <p className="text-sm text-zinc-500 mt-2">Full operational view of live intent transfers.</p>
        </div>
      </header>

      <div className="flex-1">
        <LeadTransferTerminal signals={signals} />
      </div>
    </div>
  );
}
