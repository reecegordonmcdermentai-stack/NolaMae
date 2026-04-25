import { useState, useEffect } from "react";
import { type Entry } from "@shared/schema";

interface TodaySummaryProps {
  entries: Entry[];
}

function isToday(ts: number): boolean {
  const d = new Date(ts);
  const t = new Date();
  return d.getDate() === t.getDate() && d.getMonth() === t.getMonth() && d.getFullYear() === t.getFullYear();
}

function formatTimeSince(ts: number | null): string {
  if (!ts) return "—";
  const m = Math.floor((Date.now() - ts) / 60000);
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
      <div
        className="rounded-2xl p-4"
        style={{
          backgroundColor: "#EEF4FA",
          border: "1px solid #C5DCF0",
          boxShadow: "0 1px 4px rgba(58,49,44,0.06)",
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: "#DCE8F3", border: "1px solid #B8D0E8" }}
          >
            <svg viewBox="0 0 24 24" fill="none" style={{ width: 14, height: 14 }} className="text-[#2B5F82]" stroke="currentColor" strokeWidth={1.8}>
              <path d="M8 3h8M9 3v2a2 2 0 0 0-.5 1.3L8 10v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9l-.5-3.7A2 2 0 0 0 15 5V3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 14h8" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#2B5F82]">Bottles</span>
        </div>
        <p data-testid="text-bottle-count" className="text-[36px] font-bold text-[#3A312C] leading-none tabular-nums">{bottleCount}</p>
        <p data-testid="text-last-bottle" className="text-[11px] mt-2" style={{ color: "#8A7A72" }}>
          {lastBottle ? `Last ${formatTimeSince(lastBottle)}` : "Nothing logged yet"}
        </p>
      </div>

      <div
        className="rounded-2xl p-4"
        style={{
          backgroundColor: "#FAF1E8",
          border: "1px solid #E5C5A0",
          boxShadow: "0 1px 4px rgba(58,49,44,0.06)",
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: "#EBC9AD", border: "1px solid #D4B090" }}
          >
            <svg viewBox="0 0 24 24" fill="none" style={{ width: 14, height: 14 }} className="text-[#7A4A26]" stroke="currentColor" strokeWidth={1.8}>
              <path d="M3 9c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#7A4A26]">Nappies</span>
        </div>
        <p data-testid="text-nappy-count" className="text-[36px] font-bold text-[#3A312C] leading-none tabular-nums">{nappyCount}</p>
        <p data-testid="text-last-nappy" className="text-[11px] mt-2" style={{ color: "#8A7A72" }}>
          {lastNappy ? `Last ${formatTimeSince(lastNappy)}` : "Nothing logged yet"}
        </p>
      </div>
    </div>
  );
}
