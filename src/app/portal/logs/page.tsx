"use client";

import { FileText, ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function LogsPage() {
  const logs = [
    { id: "TX-9901", date: "2026-05-03", type: "DEPLOYMENT", amount: -150000, status: "LOCKED" },
    { id: "TX-8842", date: "2026-04-12", type: "REFUND_ROLL", amount: 45000, status: "CREDITED" },
    { id: "TX-8841", date: "2026-01-10", type: "DEPLOYMENT", amount: -120000, status: "SETTLED" },
    { id: "TX-7023", date: "2025-10-05", type: "DEPLOYMENT", amount: -80000, status: "SETTLED" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 font-mono">
      <header className="flex justify-between items-end border-b border-zinc-900 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Capital Logs</h1>
          <p className="text-sm text-zinc-500 mt-2">Transparent ledger of all capital deployments and continuity rolls.</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Current Liquidity Balance</p>
          <div className="text-2xl text-white font-bold">$195,000</div>
        </div>
      </header>

      <div className="border border-zinc-800 bg-[#050505]">
        <div className="grid grid-cols-5 p-4 border-b border-zinc-800 bg-black text-xs text-zinc-500 uppercase tracking-widest">
          <div className="col-span-1">Transaction ID</div>
          <div className="col-span-1">Date</div>
          <div className="col-span-1">Type</div>
          <div className="col-span-1 text-right">Amount</div>
          <div className="col-span-1 text-right">Status</div>
        </div>
        
        <div className="divide-y divide-zinc-900/50">
          {logs.map((log) => (
            <div key={log.id} className="grid grid-cols-5 p-4 items-center text-sm hover:bg-zinc-900/30 transition-colors">
              <div className="col-span-1 text-zinc-400 flex items-center gap-2">
                <FileText className="w-4 h-4 text-zinc-600" />
                {log.id}
              </div>
              <div className="col-span-1 text-zinc-500">{log.date}</div>
              <div className="col-span-1">
                <span className={`px-2 py-1 text-[10px] uppercase tracking-widest ${
                  log.type === 'DEPLOYMENT' ? 'bg-zinc-900 text-zinc-300' : 'bg-emerald-950/30 text-emerald-500 border border-emerald-900/50'
                }`}>
                  {log.type}
                </span>
              </div>
              <div className={`col-span-1 text-right font-bold ${log.amount > 0 ? 'text-emerald-500' : 'text-white'}`}>
                <div className="flex items-center justify-end gap-1">
                  {log.amount > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3 text-zinc-600" />}
                  ${Math.abs(log.amount).toLocaleString()}
                </div>
              </div>
              <div className="col-span-1 text-right text-zinc-500 text-xs">
                {log.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
