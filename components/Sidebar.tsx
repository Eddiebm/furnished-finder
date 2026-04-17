"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  { href: "/inbox", label: "Inbox", icon: "📬" },
  { href: "/properties", label: "Properties", icon: "🏠" },
  { href: "/staff", label: "Staff", icon: "👥" },
  { href: "/tenants", label: "Tenants", icon: "🔑" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
];

export default function Sidebar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-56 bg-[#111] border-r border-[#1a1a1a] flex-col z-50">
        <div className="p-5 border-b border-[#1a1a1a]">
          <div className="text-sm font-bold tracking-tight">🏡 FF Manager</div>
          <div className="text-xs text-[#444] mt-0.5">3 active properties</div>
        </div>
        <nav className="flex-1 p-3 flex flex-col gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                path.startsWith(item.href)
                  ? "bg-white text-black font-semibold"
                  : "text-[#888] hover:text-white hover:bg-[#1a1a1a]"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-[#1a1a1a]">
          <div className="text-xs text-[#444]">Frank is watching</div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-green-400">Active</span>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-[#111] border-b border-[#1a1a1a] flex items-center justify-between px-4 py-3">
        <div className="text-sm font-bold">🏡 FF Manager</div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-green-400">Frank</span>
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="p-1.5 rounded-lg border border-[#222] text-[#888]"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {open && (
        <div className="md:hidden fixed top-12 left-0 right-0 z-40 bg-[#111] border-b border-[#1a1a1a] p-3 flex flex-col gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-colors ${
                path.startsWith(item.href)
                  ? "bg-white text-black font-semibold"
                  : "text-[#888]"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </div>
      )}

      {/* Mobile bottom tab bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#111] border-t border-[#1a1a1a] flex">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex-1 flex flex-col items-center py-2 gap-0.5 transition-colors ${
              path.startsWith(item.href) ? "text-white" : "text-[#555]"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-[10px]">{item.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
