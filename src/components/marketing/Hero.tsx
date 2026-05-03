"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-32 lg:pt-48 pb-16 flex flex-col items-start max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 border border-emerald-900/50 bg-emerald-950/20 px-3 py-1 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-500">
            Infrastructure Capacity Available
          </span>
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-tight">
          Inconsistent pipeline <br />
          <span className="text-zinc-500">kills growth.</span>
        </h1>
        
        <p className="text-lg lg:text-xl text-zinc-400 max-w-2xl mb-12 leading-relaxed">
          The Solution: Dedicated Outbound Capacity. Secure your market share with guaranteed volume fulfillment and high-intent transfers flowing directly to your sales floor.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <Link 
            href="/portal/provisioning"
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-black py-4 px-8 font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-2"
          >
            Request Allocation <ChevronRight className="w-4 h-4" />
          </Link>
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
            Fixed Pricing • Guaranteed Delivery
          </span>
        </div>
      </motion.div>
    </section>
  );
}
