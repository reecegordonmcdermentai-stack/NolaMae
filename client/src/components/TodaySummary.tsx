import { useState, useEffect } from "react";
import { type Entry } from "@shared/schema";

interface TodaySummaryProps {
  entries: Entry[];
}

function isToday(timestamp: number): boolean {
  const today = new Date();
  const d = new Date(timestamp);
  return today.getDate() === d.getDate() && today.getMonth() === d.getMonth() && today.getFullYear() === d.getFullYear();
}

function formatTimeSince(ts: number | null): string {
  if (!ts) return "—";
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  const h = Math.floor(m / 60);
  const rm = m % 60;
  if (m < 1) return "Just now";
  if (h === 0) return `${m}m ago`;
  if (rm === 0) return `${h}h ago`;
  return `${h}h ${rm}m ago`;
}

export default function TodaySummary({ entries }: TodaySummaryProps) {
  const [, setTick] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 60000);
    return () => clearInterval(iv);
  }, []);

  const todaysEntries = entries.filter(e => isToday(e.timestamp));
  const bottleCount = todaysEntries.filter(e => e.type === "bottle").length;
  const nappyCount = todaysEntries.filter(e => e.type === "nappy").length;
  const lastBottle = todaysEntries.find(e => e.type === "bottle")?.timestamp ?? null;
  const lastNappy = todaysEntries.find(e => e.type === "nappy")?.timestamp ?? null;

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-2xl bg-gradient-to-br from-sky-500/20 to-blue-600/20 border border-sky-500/25 p-4 flex flex-col gap-1"
        style={{ boxShadow: "0 4px 16px rgba(14, 165, 233, 0.15), 0 1px 4px rgba(0,0,0,0.3)" }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-sky-500/20 border border-sky-400/20 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-sky-400" stroke="currentColor" strokeWidth={2}>
              <path d="M8 3h8M9 3v2a2 2 0 0 0-.5 1.3L8 10v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9l-.5-3.7A2 2 0 0 0 15 5V3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 14h8" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-xs font-semibold text-sky-400 uppercase tracking-wider">Bottles</span>
        </div>
        <span data-testid="text-bottle-count" className="text-4xl font-black text-white tabular-nums leading-none">{bottleCount}</span>
        <span data-testid="text-last-bottle" className="text-xs text-white/50 mt-1">
          {lastBottle ? `Last ${formatTimeSince(lastBottle)}` : "None yet today"}
        </span>
      </div>

      <div className="rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 border border-amber-500/25 p-4 flex flex-col gap-1"
        style={{ boxShadow: "0 4px 16px rgba(245, 158, 11, 0.15), 0 1px 4px rgba(0,0,0,0.3)" }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-400/20 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-amber-400" stroke="currentColor" strokeWidth={2}>
              <path d="M3 9c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Nappies</span>
        </div>
        <span data-testid="text-nappy-count" className="text-4xl font-black text-white tabular-nums leading-none">{nappyCount}</span>
        <span data-testid="text-last-nappy" className="text-xs text-white/50 mt-1">
          {lastNappy ? `Last ${formatTimeSince(lastNappy)}` : "None yet today"}
        </span>
      </div>
    </div>
  );
}
