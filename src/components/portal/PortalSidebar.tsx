"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TerminalSquare, MessageSquare, LayoutGrid, FileText, Server, ShieldCheck } from "lucide-react";

export default function PortalSidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/portal", label: "Revenue Infrastructure", icon: <LayoutGrid className="w-4 h-4" /> },
    { href: "/portal/inbox", label: "Lead Transfers", icon: <MessageSquare className="w-4 h-4" /> },
    { href: "/portal/provisioning", label: "New Capacity", icon: <TerminalSquare className="w-4 h-4" /> },
    { href: "/portal/logs", label: "Capital Logs", icon: <FileText className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-64 border-r border-zinc-900 bg-[#050505] flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-zinc-900">
        <div className="flex items-center gap-2 mb-6">
          <Server className="w-5 h-5 text-emerald-500" />
          <span className="font-bold tracking-widest text-zinc-200">BULLSEYE</span>
        </div>
        
        {/* Ownership Indicator */}
        <div className="flex items-start gap-2 bg-emerald-950/20 border border-emerald-900/50 p-3">
          <ShieldCheck className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
          <div>
            <div className="text-[10px] text-emerald-500 uppercase tracking-widest">Secured Priority</div>
            <div className="text-xs text-zinc-300">ACTIVE // SENIOR</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center gap-3 px-3 py-2 text-sm transition-colors ${
              pathname === link.href 
                ? "bg-zinc-900 text-white border-l-2 border-emerald-500" 
                : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50 border-l-2 border-transparent"
            }`}
          >
            {link.icon}
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="p-6 border-t border-zinc-900 text-xs text-zinc-600">
        <p>SESSION_ID: 8F2C-65D8</p>
        <p>CLUSTER: US-EAST-1</p>
      </div>
    </aside>
  );
}
