"use client";
import { useState } from "react";
import { DEMO_INQUIRIES, PROPERTIES } from "@/lib/data";

const statusColors: Record<string, string> = {
  new: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  replied: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  intake: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  approved: "bg-green-500/10 text-green-400 border-green-500/20",
  declined: "bg-red-500/10 text-red-400 border-red-500/20",
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  if (h > 0) return `${h}h ago`;
  return `${m}m ago`;
}

export default function InboxPage() {
  const [inquiries, setInquiries] = useState(DEMO_INQUIRIES);
  const [selected, setSelected] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<Record<string, string>>({});

  const active = inquiries.find((i) => i.id === selected);
  const prop = active ? PROPERTIES.find((p) => p.id === active.propertyId) : null;

  const getDraft = (id: string) => {
    const inq = inquiries.find((i) => i.id === id);
    return editDraft[id] ?? inq?.frankDraft ?? "";
  };

  const markReplied = (id: string) => {
    setInquiries((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: "replied" as const } : i))
    );
    setSelected(null);
  };

  // Mobile: show detail view when selected
  if (active) {
    return (
      <div className="flex flex-col h-[calc(100vh-6.5rem)] md:h-screen">
        {/* Back + header */}
        <div className="p-4 border-b border-[#1a1a1a] flex items-center gap-3">
          <button
            onClick={() => setSelected(null)}
            className="text-[#666] text-sm md:hidden"
          >
            ← Back
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-semibold">{active.from}</h2>
              <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[active.status]}`}>
                {active.status}
              </span>
            </div>
            <p className="text-xs text-[#666] truncate">{active.email}{active.phone ? ` · ${active.phone}` : ""}</p>
          </div>
          {prop && (
            <a href={prop.link} target="_blank" rel="noopener noreferrer"
              className="text-xs text-blue-400 hover:underline shrink-0">
              Listing ↗
            </a>
          )}
        </div>

        {prop && (
          <div className="px-4 py-2 bg-[#111] border-b border-[#1a1a1a] text-xs text-[#888]">
            🏠 {prop.name} · {prop.beds}BR/{prop.baths}BA · ${prop.rent.toLocaleString()}/mo
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          <div>
            <p className="text-xs text-[#555] mb-2 uppercase tracking-wider">Inquiry</p>
            <div className="bg-[#111] border border-[#1a1a1a] rounded-xl p-4 text-sm text-[#ccc] leading-relaxed">
              {active.message}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <p className="text-xs text-[#555] uppercase tracking-wider">Frank&apos;s Draft Reply</p>
              <span className="text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full">AI</span>
            </div>
            <textarea
              className="w-full bg-[#111] border border-[#222] rounded-xl p-4 text-sm text-[#ccc] leading-relaxed resize-none focus:outline-none focus:border-[#333]"
              rows={10}
              value={getDraft(active.id)}
              onChange={(e) =>
                setEditDraft((prev) => ({ ...prev, [active.id]: e.target.value }))
              }
            />
          </div>
        </div>

        <div className="p-4 border-t border-[#1a1a1a] flex items-center gap-2">
          <button
            onClick={() => markReplied(active.id)}
            className="flex-1 bg-white text-black font-semibold py-3 rounded-xl text-sm"
          >
            ✅ Approve & Send
          </button>
          <button className="px-4 py-3 border border-[#222] text-[#666] rounded-xl text-sm">
            🗑
          </button>
        </div>
      </div>
    );
  }

  // List view (mobile default / desktop left panel)
  return (
    <div className="md:flex md:h-screen">
      {/* Inquiry list */}
      <div className="md:w-80 md:border-r md:border-[#1a1a1a] flex flex-col">
        <div className="p-4 border-b border-[#1a1a1a] flex items-center justify-between">
          <h1 className="font-semibold text-sm">Inbox</h1>
          <span className="text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2 py-0.5 rounded-full">
            {inquiries.filter((i) => i.status === "new").length} new
          </span>
        </div>
        <div className="flex-1 overflow-y-auto">
          {inquiries.map((inq) => {
            const p = PROPERTIES.find((pr) => pr.id === inq.propertyId);
            return (
              <button
                key={inq.id}
                onClick={() => setSelected(inq.id)}
                className="w-full text-left p-4 border-b border-[#1a1a1a] hover:bg-[#111] transition-colors active:bg-[#111]"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{inq.from}</span>
                  <span className="text-xs text-[#555]">{timeAgo(inq.receivedAt)}</span>
                </div>
                <div className="text-xs text-[#666] truncate mb-2">{inq.message}</div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#444]">{p?.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[inq.status]}`}>
                    {inq.status}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop detail panel */}
      <div className="hidden md:flex flex-1 items-center justify-center text-[#444] text-sm">
        Select an inquiry to view Frank&apos;s draft reply
      </div>
    </div>
  );
}
