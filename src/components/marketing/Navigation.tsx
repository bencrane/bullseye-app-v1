"use client";

import Link from "next/link";
import { Server, ArrowRight } from "lucide-react";

export default function Navigation() {
  return (
    <nav className="border-b border-zinc-900 bg-black/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Server className="w-6 h-6 text-emerald-500 group-hover:text-emerald-400 transition-colors" />
          <span className="text-xl font-bold tracking-widest text-zinc-200">
            BULLSEYE
          </span>
        </Link>
        
        <Link 
          href="/provisioning"
          className="bg-white text-black font-bold py-2 px-6 uppercase tracking-widest text-xs hover:bg-zinc-200 transition-colors flex items-center gap-2"
        >
          Request Allocation <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </nav>
  );
}
